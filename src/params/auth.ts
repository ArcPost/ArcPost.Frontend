export function match(param) {
  return ["login", "register", "forgot", "resend"].includes(param);
}
