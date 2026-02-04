const showPassword = document.getElementById("show-password") as HTMLInputElement
const password = document.getElementById("password-field") as HTMLInputElement
const rememberPassword = document.getElementById("remember-password") as HTMLInputElement

interface EventRouter<T extends HTMLElement> {
  eventType: keyof HTMLElementEventMap,
  element: T,
  handler: (this: T) => void
}

const eventRouters = [
  createRouter("change", showPassword, function () {
    password.type = this.checked ? "text" : "password"
  }),
  createRouter("change", rememberPassword, function () {
    // Do something here...
    console.log("Remembering password!")
    rememberPassword.value = this.checked ? "yes" : "no"
  })
] as const

eventRouters.forEach(router => {
  router.element.addEventListener(router.eventType, router.handler)
})

function createRouter<T extends HTMLElement>(
  eventType: keyof HTMLElementEventMap,
  element: T,
  handler: (this: T) => void
): EventRouter<T> {
  return { eventType, element, handler }
}
