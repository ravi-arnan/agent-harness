/** Ping desktop when a session goes idle or asks for permission. Free models can be slow, no need to babysit. */
export const Notify = async ({ $ }) => ({
  event: async ({ event }) => {
    if (event.type === "session.idle") {
      await $`notify-send -a opencode -i utilities-terminal "opencode" "Session finished"`.nothrow()
    }
    if (event.type === "permission.updated") {
      await $`notify-send -a opencode -u critical "opencode" "Permission requested"`.nothrow()
    }
  },
})
