import axios from "axios";
import { env } from "../config/env";
import { getAccessToken } from "../lib/storage";
import { http, unwrap } from "./http";
import type { Insurance, FileRecord } from "../types/domain";
import type { InsuranceInput } from "./schemas";

interface InsuranceListResponse {
  data: Insurance[];
  total: number;
}

export function listInsurances(
  params?: Record<string, string | number | boolean | undefined>,
) {
  return unwrap<InsuranceListResponse>(http.get("/insurances", { params }));
}

export function createInsurance(payload: InsuranceInput) {
  return unwrap<Insurance>(http.post("/insurances", payload));
}

export function updateInsurance(id: string, payload: Partial<InsuranceInput>) {
  return unwrap<Insurance>(http.patch(`/insurances/${id}`, payload));
}

export function deleteInsurance(id: string) {
  return unwrap<null>(http.delete(`/insurances/${id}`));
}

export function restoreInsurance(id: string) {
  return unwrap<Insurance>(http.post(`/insurances/${id}/restore`));
}

export function uploadInsuranceFile(file: File, category = "OTHER") {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("category", category);

  const token = getAccessToken();

  return axios
    .post<{ success: boolean; message: string; data: FileRecord }>(
      `${env.apiBaseUrl}/files`,
      formData,
      {
        headers: {
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      },
    )
    .then((response) => response.data.data);
}
