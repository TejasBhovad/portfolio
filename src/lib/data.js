import { readFileSync } from "fs";

const read = (file) => JSON.parse(readFileSync(`./private/${file}`, "utf8"));

export const getProfile = async () => read("profile.json");
export const getExperience = async () => read("experience.json");
export const getProjects = async () => read("projects.json");

export const SITE_URL = "https://tejasbhovad.com";
