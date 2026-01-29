import type { PageServerLoad, Actions } from "./$types.js";
import { fail } from "@sveltejs/kit";
import { superValidate } from "sveltekit-superforms";
import { zod4 } from "sveltekit-superforms/adapters";
import { formSchema } from "./schema";

export const load: PageServerLoad = async () => {
  return {
    form: await superValidate(zod4(formSchema))
  };
};

export const actions = {
  default: async ({ request }) => {
    console.log(request);
    const formData = await request.formData();
    const data = { email: formData.get("email") };

    await fetch("https://mailcoach.app/api/…", {
      method: "POST",
      body: JSON.stringify(data)
    });
  }
};
