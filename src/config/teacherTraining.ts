function getTeacherTrainingForm() {
  const configuredUrl = process.env.NEXT_PUBLIC_TEACHER_TRAINING_FORM_URL;
  if (!configuredUrl) return undefined;

  let url: URL;
  try {
    url = new URL(configuredUrl);
  } catch {
    throw new Error("NEXT_PUBLIC_TEACHER_TRAINING_FORM_URL must be an absolute HTTPS Google Forms URL.");
  }

  if (
    url.protocol !== "https:" ||
    url.hostname !== "docs.google.com" ||
    !/^\/forms\/d\/(?:e\/)?[^/]+\/viewform\/?$/.test(url.pathname)
  ) {
    throw new Error("NEXT_PUBLIC_TEACHER_TRAINING_FORM_URL must use the published docs.google.com/forms/.../viewform URL.");
  }

  const responderUrl = new URL(url);
  responderUrl.searchParams.delete("embedded");
  const embedUrl = new URL(responderUrl);
  embedUrl.searchParams.set("embedded", "true");

  return { responderUrl: responderUrl.toString(), embedUrl: embedUrl.toString() };
}

export const teacherTrainingForm = getTeacherTrainingForm();
