"use client";

import axios from "axios";
export const GetData = async (endpoint) => {
  try {
    const response = await axios.get(
      `https://back.saidoff.uz/api/v1/${endpoint}`,
      {
        headers: { "Content-Type": "application/json" },
      }
    );
    return response.data;
  } catch (error) {
    console.error(error);
    return null;
  }
};
