"use client";

import { createContext, useCallback, useContext, useMemo } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ApiError, feedbackApi, projectsApi, submissionsApi, tasksApi, usersApi, workspaceApi } from "@/lib/api";
import { useAuth } from "@/lib/auth/AuthProvider";
import { enqueue } from "@/lib/offline/outbox";
import { refreshStorage } from "@/lib/storage";
import {
  linkStepsToSubmissions,
  toUiActivity,
  toUiFeedback,
  toUiIntern,
  toUiMentor,
  toUiProject,
  toUiSubmission,
  toUiTask,
} from "./adapters";

const WorkspaceContext = createContext(null);
const POLL_MS = 60_000;
const EMPTY = { tasks: [], submissions: [], feedback: [], projects: [], interns: [], mentors: [], mentorOptions: [], overview: null };

/** Turns the one-request answer into the shape the rest of the app uses; a section the server skipped keeps its last value. */
function toRaw(data, previous) {
  return {
    tasks: data.tasks ?? previous.tasks,
    submissions: data.submissions ?? previous.submissions,
    feedback: data.feedback ?? previous.feedback,
    projects: data.projects ?? previous.projects,
    mentorOptions: data.mentorOptions ?? previous.mentorOptions,
    interns: data.users ? data.users.filter((u) => u.role === "intern") : previous.interns,
    mentors: data.users ? data.users.filter((u) => u.role === "mentor") : previous.mentors,
    overview: data.overview ?? previous.overview,
  };
}

const networkDown = (error) => error instanceof ApiError && error.status === 0;

/**
 * The single source of truth for everything the signed-in person can see. One request loads it
 * (scoped by role on the server), TanStack Query keeps it fresh and remembers it, and the last copy is
 * saved on this device so the dashboard appears instantly after a reload and stays readable offline.
 * After every change the data is re-fetched, so the screen always shows what the server holds.
 */
export function WorkspaceProvider({ children }) {
  const { user, status } = useAuth();
  const queryClient = useQueryClient();
  const userId = user?.id ?? user?._id;
  const verified = status === "authenticated";
  const queryKey = useMemo(() => ["workspace", userId ?? null, user?.role ?? null], [userId, user?.role]);

  const query = useQuery({
    queryKey,
    enabled: Boolean(userId) && verified,
    queryFn: async () => {
      const { data, failed } = await workspaceApi.get();
      const previous = queryClient.getQueryData(queryKey) ?? EMPTY;
      return { ...toRaw(data, previous), failed };
    },
    staleTime: 30_000,
    refetchInterval: POLL_MS, // keeps the screen fresh when other people change things
    refetchIntervalInBackground: false,
    meta: { persist: true },
  });

  const raw = query.data ?? EMPTY;
  const ready = Boolean(query.data) || query.isError;
  const error = query.isError && !query.data
    ? query.error?.message || "Could not load your data."
    : raw.failed?.length
      ? "Some of your data could not be loaded."
      : "";

  const load = useCallback(() => queryClient.refetchQueries({ queryKey }), [queryClient, queryKey]);

  /* ---------------------------- derived UI data --------------------------- */
  const data = useMemo(() => {
    const submissions = raw.submissions.map(toUiSubmission);
    const tasks = linkStepsToSubmissions(raw.tasks.map(toUiTask), submissions);
    const projects = raw.projects.map((p) => toUiProject(p, tasks));
    const feedback = raw.feedback.map(toUiFeedback);
    const interns = raw.interns.map(toUiIntern);
    const mentors = raw.mentors.map(toUiMentor);
    const mentorOptions = raw.mentorOptions.map((m) => ({ value: m.id, label: m.label }));
    const activity = (raw.overview?.activity ?? []).map(toUiActivity);
    return { tasks, submissions, projects, feedback, interns, mentors, mentorOptions, activity, overview: raw.overview };
  }, [raw]);

  /* -------------------------------- lookups -------------------------------- */
  const apiIdOf = useCallback(
    (list, id) => data[list].find((item) => item.id === id || item.apiId === id)?.apiId ?? id,
    [data],
  );

  /** Runs a change on the server, then reloads. Errors propagate so each page can show them. */
  const mutate = useCallback(
    async (fn) => {
      const result = await fn();
      await load();
      refreshStorage(); // uploads / deletes change the user's storage numbers
      return result;
    },
    [load],
  );

  /** Low-risk changes keep working without a connection: they are saved here and sent when it returns. */
  const requestFeedback = useCallback(
    async (payload) => {
      const queue = async () => {
        await enqueue({ userId, type: "feedback.request", payload });
        return { queued: true };
      };
      if (!verified || (typeof navigator !== "undefined" && navigator.onLine === false)) return queue();
      try {
        return await mutate(() => feedbackApi.request(payload));
      } catch (error) {
        if (networkDown(error)) return queue();
        throw error;
      }
    },
    [mutate, userId, verified],
  );

  const actions = useMemo(
    () => ({
      refresh: load,

      /* ----- intern: submissions ----- */
      createSubmission: (payload) => mutate(() => submissionsApi.create(payload)),
      editSubmission: (id, payload) => mutate(() => submissionsApi.update(apiIdOf("submissions", id), payload)),
      reviseSubmission: (id, payload) => mutate(() => submissionsApi.revise(apiIdOf("submissions", id), payload)),
      withdrawSubmission: (id) => mutate(() => submissionsApi.withdraw(apiIdOf("submissions", id))),
      restoreSubmission: (id) => mutate(() => submissionsApi.restore(apiIdOf("submissions", id))),
      deleteSubmission: (id) => mutate(() => submissionsApi.remove(apiIdOf("submissions", id))),

      /* ----- intern: feedback ----- */
      requestFeedback,
      setFeedbackStatus: (id, status) => mutate(() => feedbackApi.setStatus(apiIdOf("feedback", id), status)),
      addSuggestion: (id, index) => mutate(() => feedbackApi.addSuggestion(apiIdOf("feedback", id), index)),

      /* ----- intern: projects ----- */
      requestReview: (projectId, note) => mutate(() => projectsApi.requestReview(projectId, note)),
      scheduleMeeting: (projectId, body) => mutate(() => projectsApi.scheduleMeeting(projectId, body)),
      addResource: (projectId, body) => mutate(() => projectsApi.addResource(projectId, body)),
      /** Several files / links at once (already uploaded); reloads once at the end. */
      addResources: (projectId, list) =>
        mutate(async () => {
          for (const body of list) await projectsApi.addResource(projectId, body);
        }),
      removeResource: (projectId, resourceId) => mutate(() => projectsApi.removeResource(projectId, resourceId)),
      addDocumentation: (projectId, body) => mutate(() => projectsApi.addDocumentation(projectId, body)),
      removeDocumentation: (projectId, key) => mutate(() => projectsApi.removeDocumentation(projectId, key)),

      /* ----- staff ----- */
      reviewSubmission: (id, body) => mutate(() => submissionsApi.review(apiIdOf("submissions", id), body)),
      createProject: (body) => mutate(() => projectsApi.create(body)),
      updateProject: (id, body) => mutate(() => projectsApi.update(id, body)),
      deleteProject: (id) => mutate(() => projectsApi.remove(id)),
      createTask: (body) => mutate(() => tasksApi.create(body)),
      updateTask: (id, body) => mutate(() => tasksApi.update(id, body)),
      deleteTask: (id) => mutate(() => tasksApi.remove(id)),
      addTaskStep: (id, text) => mutate(() => tasksApi.addStep(id, text)),
      approveStep: (taskId, stepId, note) => mutate(() => tasksApi.approveStep(taskId, stepId, note)),
      requestStepChanges: (taskId, stepId, note) => mutate(() => tasksApi.requestChanges(taskId, stepId, note)),
      giveFeedback: (body) => mutate(() => feedbackApi.give(body)),
      respondFeedback: (id, body) => mutate(() => feedbackApi.respond(apiIdOf("feedback", id), body)),
      createUser: (body) => mutate(() => usersApi.create(body)),
      updateUser: (id, body) => mutate(() => usersApi.update(id, body)),
      approveMentor: (id) => mutate(() => usersApi.approve(id)),
      deactivateUser: (id) => mutate(() => usersApi.deactivate(id)),
      resetPassword: (id, password) => usersApi.resetPassword(id, password),
    }),
    [load, mutate, apiIdOf, requestFeedback],
  );

  const value = useMemo(() => ({ ...data, ready, error, actions }), [data, ready, error, actions]);
  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
}

export function useWorkspace() {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) throw new Error("useWorkspace must be used inside WorkspaceProvider");
  return ctx;
}
