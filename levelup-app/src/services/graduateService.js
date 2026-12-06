import { apiClient } from "./apiClient.js";

/** Calls to the /api/graduates endpoints. */
export const graduateService = {
  getAll: () => apiClient.get("/graduates"),
  getById: (id) => apiClient.get(`/graduates/${id}`),
  create: (graduate) => apiClient.post("/graduates", graduate),
  update: (id, graduate) => apiClient.put(`/graduates/${id}`, graduate),
  remove: (id) => apiClient.delete(`/graduates/${id}`),
};
