be9ddb0 -- Chivicks Hazard -- 2026-12-05

feat: add ui

I have built the screen designed by Stitch for the app. I genuinely do
not like the way it looks on the app, but for me, it's better than
overthinking for a googol number of years to get the best design.

Meanwhile, I am beginning to understand Electron's preload script and
contextBridge API better. Basically, after creating your function with
NodeJS and exporting them, you import them into the preload script and
expose them to the renderer process (React) for it to be used. The next
thing now is to understand how to use Electron's IPC
(Inter-Process Communication) protocol to send and receive data between
the main and renderer processes.

So yeah. That's it for now.
Until the next commit.....bye 👋



c850137 -- Chivicks Hazard -- 2026-12-01

chore!: setup and initialise project

Today is the first day of the project, YTD. Well, it simply stands for
Youtube Downloader. This is me giving it yt-dlp a UI, because there are
some days where I simply don't want to touch the command line, and I'm
sure there are a lot of people who could benefit from this too. So yeah,
this is my little contribution to the society, and for a start, my first
open source project.

So yeah. That's it for now.
Until the next commit......bye 👋


