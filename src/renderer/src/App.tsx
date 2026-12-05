function App(): React.JSX.Element {
  // const ipcHandle = (): void => window.electron.ipcRenderer.send('ping')
  // const [chromeVersion, setChromeVersion] = useState<string>('')

  // const getChromeVersion = (): void => {
  //   const version = window.api.callMe()

  //   setChromeVersion(version)
  // }

  return (
    <div className="bg-surface text-text-primary font-body antialiased selection:bg-accent selection:text-on-accent">
      <div
        className="min-h-[1024px] flex bg-surface"
        data-stitch-vh="min-h-[1024px]===min-h-screen"
      >
        {/* <!-- Left Sidebar (240px fixed) --> */}
        <aside
          className="w-60 shrink-0 min-h-[1024px] bg-surface-sidebar border-r border-border-subtle flex flex-col justify-between p-lg"
          data-stitch-vh="min-h-[1024px]===min-h-screen"
        >
          <div className="flex flex-col gap-xl">
            {/* <!-- Application Logo & Name --> */}
            <div className="flex items-center gap-md px-sm pt-xs">
              <div className="w-9 h-9 rounded bg-accent flex items-center justify-center shrink-0">
                <i data-lucide="download" className="w-5 h-5 text-on-accent" aria-hidden="true"></i>
              </div>
              <div className="flex flex-col">
                <span
                  data-design-text-token="title-md"
                  className="font-title text-title-md text-text-primary tracking-tight"
                >
                  DOWNLOADER
                </span>
                <span
                  data-design-text-token="label-xs"
                  className="font-label text-label-xs text-text-muted uppercase"
                >
                  MEDIA UTILITY
                </span>
              </div>
            </div>

            {/* <!-- Primary Navigation --> */}
            <nav aria-label="Main navigation">
              <ul
                data-component-id="list-interactive"
                data-component-type="list"
                data-component-variant="interactive"
                className="flex flex-col gap-xs"
              >
                <li>
                  <a
                    href="#home"
                    aria-current="page"
                    className="flex items-center gap-md px-md py-sm rounded bg-accent-subtle text-accent-text font-label text-label-md transition-colors duration-state-change ease-state-change"
                  >
                    <i data-lucide="home" className="w-4 h-4 shrink-0" aria-hidden="true"></i>
                    <span data-design-text-token="label-md">Home</span>
                  </a>
                </li>
                <li>
                  <a
                    href="#downloads"
                    className="flex items-center justify-between gap-md px-md py-sm rounded text-text-secondary hover:bg-surface-hover hover:text-text-primary font-label text-label-md transition-colors duration-state-change ease-state-change"
                  >
                    <span className="flex items-center gap-md">
                      <i data-lucide="download" className="w-4 h-4 shrink-0" aria-hidden="true"></i>
                      <span data-design-text-token="label-md">Downloads</span>
                    </span>
                    <span
                      data-design-text-token="label-xs"
                      className="font-label text-label-xs text-accent-text bg-accent-subtle px-sm py-xs rounded-full tabular-nums"
                    >
                      1
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="#history"
                    className="flex items-center gap-md px-md py-sm rounded text-text-secondary hover:bg-surface-hover hover:text-text-primary font-label text-label-md transition-colors duration-state-change ease-state-change"
                  >
                    <i data-lucide="history" className="w-4 h-4 shrink-0" aria-hidden="true"></i>
                    <span data-design-text-token="label-md">History</span>
                  </a>
                </li>
                <li>
                  <a
                    href="#settings"
                    className="flex items-center gap-md px-md py-sm rounded text-text-secondary hover:bg-surface-hover hover:text-text-primary font-label text-label-md transition-colors duration-state-change ease-state-change"
                  >
                    <i data-lucide="settings" className="w-4 h-4 shrink-0" aria-hidden="true"></i>
                    <span data-design-text-token="label-md">Settings</span>
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          {/* <!-- Bottom Tip Card & About/Help --> */}
          <div className="flex flex-col gap-md">
            <article
              data-component-id="card-tip"
              data-component-type="card"
              data-component-variant="elevated"
              className="bg-surface-card border border-border-subtle rounded-lg p-lg flex flex-col gap-sm"
            >
              <div className="flex items-center gap-sm text-text-primary">
                <i
                  data-lucide="sparkles"
                  className="w-4 h-4 text-accent-text shrink-0"
                  aria-hidden="true"
                ></i>
                <span
                  data-design-text-token="label-sm"
                  className="font-label text-label-sm text-text-primary"
                >
                  Quick tip
                </span>
              </div>
              <p
                data-design-text-token="body-sm"
                className="font-body text-body-sm text-text-muted text-pretty"
              >
                Paste a playlist link to queue multiple tracks or episodes in one step.
              </p>
            </article>

            <div className="border-t border-border-subtle pt-md flex items-center justify-between px-sm">
              <button
                type="button"
                className="inline-flex items-center gap-sm text-text-muted hover:text-text-primary font-label text-label-sm transition-colors duration-state-change"
              >
                <i data-lucide="help-circle" className="w-4 h-4" aria-hidden="true"></i>
                <span data-design-text-token="label-sm">About &amp; Help</span>
              </button>
              <span
                data-design-text-token="label-xs"
                className="font-label text-label-xs text-text-muted tabular-nums"
              >
                v2.4.0
              </span>
            </div>
          </div>
        </aside>

        {/* <!-- Main Workspace Column --> */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* <!-- Top Navigation Bar (72px height) --> */}
          <header className="h-[72px] shrink-0 border-b border-border-subtle bg-surface px-2xl flex items-center justify-between gap-lg">
            <div className="flex flex-col">
              <h2
                data-design-text-token="headline-md"
                className="font-headline text-headline-md text-text-primary"
              >
                Home
              </h2>
              <p
                data-design-text-token="body-sm"
                className="font-body text-body-sm text-text-muted"
              >
                Extract and process YouTube media locally with yt-dlp &amp; FFmpeg
              </p>
            </div>

            <div className="flex items-center gap-md">
              <div className="inline-flex items-center gap-sm px-md py-xs rounded-full bg-surface-card border border-border-subtle">
                <span
                  className="w-2 h-2 rounded-full bg-success shrink-0"
                  aria-hidden="true"
                ></span>
                <span
                  data-design-text-token="label-sm"
                  className="font-label text-label-sm text-text-secondary"
                >
                  System ready
                </span>
              </div>

              <button
                data-component-id="button-icon"
                data-component-type="button"
                data-component-variant="icon"
                type="button"
                aria-label="Application settings"
                className="inline-flex items-center justify-center w-9 h-9 rounded bg-transparent hover:bg-surface-hover text-text-secondary hover:text-text-primary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <i data-lucide="sliders-horizontal" className="w-4 h-4" aria-hidden="true"></i>
              </button>
            </div>
          </header>

          {/* <!-- Scrollable Main Content Area --> */}
          <main className="flex-1 overflow-y-auto px-2xl py-2xl">
            <div className="max-w-5xl mx-auto flex flex-col gap-xl">
              {/* <!-- Hero Section --> */}
              <section aria-labelledby="hero-heading" className="flex flex-col items-start gap-sm">
                <span
                  data-design-text-token="label-xs"
                  className="inline-flex items-center px-md py-xs rounded-full bg-accent-subtle border border-accent-border text-accent-text font-label text-label-xs uppercase"
                >
                  YOUR MEDIA DOWNLOAD CENTER
                </span>
                <h1
                  id="hero-heading"
                  data-component-id="typography-display"
                  data-component-type="typography"
                  data-component-variant="display"
                  data-design-text-token="headline-lg"
                  className="font-headline text-headline-lg text-text-primary text-balance"
                >
                  Download your favorites<span className="text-accent">.</span>
                </h1>
                <p
                  data-component-id="typography-body"
                  data-component-type="typography"
                  data-component-variant="body"
                  data-design-text-token="body-md"
                  className="font-body text-body-md text-text-secondary text-pretty"
                >
                  Save videos and audio in the quality you want.
                </p>
              </section>

              {/* <!-- URL Input Card --> */}
              <section aria-label="Video URL input">
                <article
                  data-component-id="card-url"
                  data-component-type="card"
                  data-component-variant="elevated"
                  className="bg-surface-card border border-border-subtle rounded-lg p-xl flex flex-col gap-lg"
                >
                  <header className="flex items-start justify-between gap-lg">
                    <div className="flex items-center gap-md">
                      <div className="w-9 h-9 rounded bg-accent-subtle border border-accent-border flex items-center justify-center shrink-0">
                        <i
                          data-lucide="link-2"
                          className="w-4 h-4 text-accent-text"
                          aria-hidden="true"
                        ></i>
                      </div>
                      <div className="flex flex-col">
                        <h2
                          data-design-text-token="title-md"
                          className="font-title text-title-md text-text-primary"
                        >
                          Enter video URL
                        </h2>
                        <p
                          data-design-text-token="body-sm"
                          className="font-body text-body-sm text-text-muted"
                        >
                          Paste a YouTube link to get started
                        </p>
                      </div>
                    </div>
                  </header>

                  <div className="flex flex-col gap-sm">
                    <div className="flex items-center gap-md">
                      <label htmlFor="youtube-url-input" className="sr-only">
                        YouTube video URL
                      </label>
                      <div className="relative flex-1 flex items-center">
                        <input
                          id="youtube-url-input"
                          type="url"
                          placeholder="https://www.youtube.com/watch?v=..."
                          inputMode="url"
                          aria-describedby="url-helper-text"
                          className="w-full rounded-md bg-surface-elevated border border-border-subtle px-lg py-md text-body-md text-text-primary placeholder:text-text-disabled focus:border-accent focus:ring-1 focus:ring-accent focus:outline-none transition-colors duration-state-change ease-state-change"
                        />
                      </div>

                      <button
                        id="paste-url-btn"
                        data-component-id="button-with-icon"
                        data-component-type="button"
                        data-component-variant="with-icon"
                        type="button"
                        className="inline-flex items-center justify-center gap-sm px-lg py-md rounded-md bg-surface-elevated hover:bg-surface-hover border border-border-subtle text-text-primary font-label text-label-md shrink-0 transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        <i
                          data-lucide="clipboard"
                          className="w-4 h-4 text-text-secondary"
                          aria-hidden="true"
                        ></i>
                        <span data-design-text-token="label-md">Paste</span>
                      </button>
                    </div>

                    <p
                      id="url-helper-text"
                      data-design-text-token="label-sm"
                      className="font-label text-label-sm text-text-muted"
                    >
                      Standard YouTube watch, youtu.be, and Shorts URLs are supported.
                    </p>
                  </div>
                </article>
              </section>

              {/* <!-- Download Configuration (Side-by-Side Cards) --> */}
              <section
                aria-label="Download configuration"
                className="grid grid-cols-1 md:grid-cols-2 gap-xl items-stretch"
              >
                {/* <!-- Download Type Card --> */}
                <article
                  data-component-id="card-config"
                  data-component-type="card"
                  data-component-variant="elevated"
                  className="bg-surface-card border border-border-subtle rounded-lg p-xl flex flex-col gap-lg h-full"
                >
                  <header className="flex flex-col">
                    <h2
                      data-design-text-token="title-md"
                      className="font-title text-title-md text-text-primary"
                    >
                      Download type
                    </h2>
                    <p
                      data-design-text-token="body-sm"
                      className="font-body text-body-sm text-text-muted"
                    >
                      Choose video with audio or audio-only extraction
                    </p>
                  </header>

                  <div className="grid grid-cols-2 gap-md flex-1">
                    <button
                      id="type-video-btn"
                      type="button"
                      data-media-type="video"
                      aria-pressed="true"
                      className="bg-accent-subtle border border-accent rounded-md px-lg py-lg flex items-center gap-md text-left transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <div className="w-9 h-9 rounded bg-surface-card border border-accent-border flex items-center justify-center shrink-0">
                        <i
                          data-lucide="video"
                          className="w-4 h-4 text-accent-text"
                          aria-hidden="true"
                        ></i>
                      </div>
                      <span
                        data-design-text-token="label-md"
                        className="font-label text-label-md text-text-primary"
                      >
                        Video
                      </span>
                    </button>

                    <button
                      id="type-audio-btn"
                      type="button"
                      data-media-type="audio"
                      aria-pressed="false"
                      className="bg-surface-elevated hover:bg-surface-hover border border-border-subtle rounded-md px-lg py-lg flex items-center gap-md text-left transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <div className="w-9 h-9 rounded bg-surface-card border border-border-subtle flex items-center justify-center shrink-0">
                        <i
                          data-lucide="music"
                          className="w-4 h-4 text-text-secondary"
                          aria-hidden="true"
                        ></i>
                      </div>
                      <span
                        data-design-text-token="label-md"
                        className="font-label text-label-md text-text-primary"
                      >
                        Audio
                      </span>
                    </button>
                  </div>
                </article>

                {/* <!-- Quality Selection Card --> */}
                <article
                  data-component-id="card-config"
                  data-component-type="card"
                  data-component-variant="elevated"
                  className="bg-surface-card border border-border-subtle rounded-lg p-xl flex flex-col justify-between gap-lg h-full"
                >
                  <header className="flex flex-col">
                    <h2
                      data-design-text-token="title-md"
                      className="font-title text-title-md text-text-primary"
                    >
                      Quality selection
                    </h2>
                    <p
                      id="quality-subtitle"
                      data-design-text-token="body-sm"
                      className="font-body text-body-sm text-text-muted"
                    >
                      Select target video resolution
                    </p>
                  </header>

                  <div className="flex flex-col gap-sm">
                    <label
                      htmlFor="quality-select"
                      data-design-text-token="label-sm"
                      className="font-label text-label-sm text-text-secondary"
                    >
                      Target quality
                    </label>
                    <div className="relative">
                      <select
                        id="quality-select"
                        className="w-full appearance-none rounded-md bg-surface-elevated border border-border-subtle px-lg py-md pr-10 text-body-md text-text-primary focus:border-accent focus:ring-1 focus:ring-accent focus:outline-none transition-colors duration-state-change ease-state-change"
                      >
                        <option value="best">Best available</option>
                        <option value="2160p">2160p (4K UHD)</option>
                        <option value="1440p">1440p (QHD)</option>
                        <option value="1080p" selected>
                          1080p (Full HD)
                        </option>
                        <option value="720p">720p (HD)</option>
                        <option value="480p">480p</option>
                        <option value="360p">360p</option>
                      </select>
                    </div>
                    <span
                      data-design-text-token="label-sm"
                      className="font-label text-label-sm text-text-muted"
                    >
                      FFmpeg automatically merges highest-bitrate audio streams.
                    </span>
                  </div>
                </article>
              </section>

              {/* <!-- Compact Format & Download Location Bar --> */}
              <section
                aria-label="Format and destination"
                className="bg-surface-card border border-border-subtle rounded-lg px-xl py-lg flex flex-wrap items-center justify-between gap-lg"
              >
                <div className="flex items-center gap-md">
                  <span
                    data-design-text-token="label-sm"
                    className="font-label text-label-sm text-text-secondary"
                  >
                    Output format
                  </span>
                  <div
                    id="format-pills"
                    className="flex items-center gap-xs bg-surface-elevated p-xs rounded-md border border-border-subtle"
                  >
                    <button
                      type="button"
                      data-format="MP4"
                      className="px-md py-xs rounded-sm bg-accent-subtle border border-accent-border text-accent-text font-label text-label-sm transition-colors duration-state-change"
                    >
                      MP4
                    </button>
                    <button
                      type="button"
                      data-format="MKV"
                      className="px-md py-xs rounded-sm text-text-secondary hover:text-text-primary font-label text-label-sm transition-colors duration-state-change"
                    >
                      MKV
                    </button>
                    <button
                      type="button"
                      data-format="WEBM"
                      className="px-md py-xs rounded-sm text-text-secondary hover:text-text-primary font-label text-label-sm transition-colors duration-state-change"
                    >
                      WEBM
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-md">
                  <div className="flex items-center gap-sm text-text-secondary">
                    <i
                      data-lucide="folder"
                      className="w-4 h-4 text-text-muted shrink-0"
                      aria-hidden="true"
                    ></i>
                    <span
                      data-design-text-token="label-sm"
                      className="font-label text-label-sm text-text-muted"
                    >
                      Save to:
                    </span>
                    <span
                      data-design-text-token="body-sm"
                      className="font-body text-body-sm text-text-primary"
                    >
                      ~/Downloads/YouTube
                    </span>
                  </div>
                  <button
                    type="button"
                    className="px-md py-xs rounded bg-surface-elevated hover:bg-surface-hover border border-border-subtle text-text-secondary hover:text-text-primary font-label text-label-sm transition-colors duration-state-change"
                  >
                    <span data-design-text-token="label-sm">Change</span>
                  </button>
                </div>
              </section>

              {/* <!-- Primary Download Action --> */}
              <div>
                <button
                  id="add-queue-btn"
                  data-component-id="button-primary"
                  data-component-type="button"
                  data-component-variant="primary"
                  type="button"
                  className="w-full inline-flex items-center justify-center gap-sm px-xl py-lg rounded-md bg-accent hover:bg-accent-hover text-on-accent font-label text-label-md transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <i data-lucide="download" className="w-4 h-4" aria-hidden="true"></i>
                  <span data-design-text-token="label-md">Add to download queue</span>
                </button>
              </div>

              {/* <!-- Recent Downloads Section --> */}
              <section
                aria-labelledby="recent-downloads-heading"
                className="flex flex-col gap-lg pt-sm"
              >
                <div className="flex items-end justify-between gap-lg">
                  <div className="flex flex-col gap-xs">
                    <h2
                      id="recent-downloads-heading"
                      data-design-text-token="title-md"
                      className="font-title text-title-md text-text-primary"
                    >
                      Recent downloads
                    </h2>
                    <p
                      data-design-text-token="body-sm"
                      className="font-body text-body-sm text-text-muted"
                    >
                      Your latest download activity
                    </p>
                  </div>
                  <a
                    href="#downloads"
                    className="inline-flex items-center gap-xs text-text-secondary hover:text-text-primary font-label text-label-sm transition-colors duration-state-change"
                  >
                    <span data-design-text-token="label-sm">View all</span>
                    <i data-lucide="chevron-right" className="w-4 h-4" aria-hidden="true"></i>
                  </a>
                </div>

                <ul
                  data-component-id="list-trailing-action"
                  data-component-type="list"
                  data-component-variant="with-trailing-action"
                  className="flex flex-col gap-md"
                >
                  {/* <!-- Active Download Row --> */}
                  <li className="bg-surface-card border border-border-subtle rounded-lg p-lg flex items-center gap-lg">
                    <img
                      src="https://lh3.googleusercontent.com/aida/ALJJyrDUb8eZxwiLrJbXJuPy7sLDyHDDsXqS0Ex8pR6mpbHzSJX3QYUPCdBasHAtzhgNH_oVQH9PGdzu7az2nLZqEdv4T2M2snvye6QHFeJf13ziz-Ot4BVVjspma8FzBO4uRsfyaqR3E5irux9JtM0jgbnYNEZVOZKjqQjj0waB49h-qkaH7Ex2OtfVnc-gyZHiK-5B3gNai9YlysmhrAZGyuFcXjJ4IlU4pq78Q1rL7E4zJ87GtsXSaGkplZdFZh0"
                      alt="Analog Synth Jam studio session thumbnail"
                      className="w-28 h-16 object-cover rounded border border-border-subtle shrink-0"
                      data-stitch-original-src="a08d64dd14204959===../../images/thumb_synth_session.jpg"
                    />

                    <div className="flex-1 min-w-0 flex flex-col gap-sm">
                      <div className="flex items-center justify-between gap-lg">
                        <h3
                          data-design-text-token="title-md"
                          className="font-title text-title-md text-text-primary truncate"
                        >
                          Analog Synth Jam — Late Night Studio Session
                        </h3>
                        <div className="flex items-center gap-md shrink-0">
                          <span
                            data-design-text-token="label-sm"
                            className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-accent-subtle border border-accent-border text-accent-text font-label text-label-sm"
                          >
                            Downloading
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-lg">
                        <div className="flex items-center gap-sm text-text-muted shrink-0">
                          <span
                            data-design-text-token="label-sm"
                            className="font-label text-label-sm text-text-secondary"
                          >
                            MP3
                          </span>
                          <span aria-hidden="true">·</span>
                          <span
                            data-design-text-token="label-sm"
                            className="font-label text-label-sm tabular-nums"
                          >
                            320 kbps
                          </span>
                          <span aria-hidden="true">·</span>
                          <span
                            data-design-text-token="label-sm"
                            className="font-label text-label-sm tabular-nums"
                          >
                            14.8 MB
                          </span>
                        </div>

                        <div className="flex-1 flex items-center gap-md">
                          <div className="flex-1 h-1.5 bg-surface-elevated rounded-full overflow-hidden">
                            <div
                              className="h-full bg-accent rounded-full w-[68%]"
                              role="progressbar"
                              aria-valuenow={68}
                              aria-valuemin={0}
                              aria-valuemax={100}
                            ></div>
                          </div>
                          <span
                            data-design-text-token="label-sm"
                            className="font-label text-label-sm text-text-primary tabular-nums w-9 text-right"
                          >
                            68%
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      data-component-id="button-icon"
                      data-component-type="button"
                      data-component-variant="icon"
                      type="button"
                      aria-label="Options for Analog Synth Jam"
                      className="inline-flex items-center justify-center w-9 h-9 rounded bg-transparent hover:bg-surface-hover text-text-muted hover:text-text-primary shrink-0 transition-colors duration-state-change"
                    >
                      <i data-lucide="more-vertical" className="w-4 h-4" aria-hidden="true"></i>
                    </button>
                  </li>

                  {/* <!-- Completed Download Row --> */}
                  <li className="bg-surface-card border border-border-subtle rounded-lg p-lg flex items-center gap-lg">
                    <img
                      src="https://lh3.googleusercontent.com/aida/ALJJyrAFHba7aqafbT7D4xQDD7mjXJxHJ-lxAWwksPJzRqynZe0Hw3cAr9OJi4ROHxGxdtRTeojXNOA1xgCLG2mjZXBZ_6V4tKQ3teRwr7Jm6ow6jZyscqBH4TNqBkTfWcItC7-Qa1Y_cDg_vG-iijzhr9DcYMGe-Ovf0adboKAUBzzZ14KFI4rJWI-ZB6CEVyh0_l_TJGF8-GZQMSfH5UVkUANC7TvHhDyvfkQ2TfoCkn2XShN_Mm1MMjhbgCzq47-V"
                      alt="Industrial Camera Rig design documentary thumbnail"
                      className="w-28 h-16 object-cover rounded border border-border-subtle shrink-0"
                      data-stitch-original-src="aa40021662af7168===../../images/thumb_industrial_doc.jpg"
                    />

                    <div className="flex-1 min-w-0 flex flex-col gap-sm">
                      <div className="flex items-center justify-between gap-lg">
                        <h3
                          data-design-text-token="title-md"
                          className="font-title text-title-md text-text-primary truncate"
                        >
                          Designing Precision Hardware — Industrial Documentary
                        </h3>
                        <div className="flex items-center gap-md shrink-0">
                          <span
                            data-design-text-token="label-sm"
                            className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-success-subtle text-success font-label text-label-sm"
                          >
                            <i
                              data-lucide="check-circle-2"
                              className="w-3.5 h-3.5"
                              aria-hidden="true"
                            ></i>
                            Completed
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-lg">
                        <div className="flex items-center gap-sm text-text-muted shrink-0">
                          <span
                            data-design-text-token="label-sm"
                            className="font-label text-label-sm text-text-secondary"
                          >
                            MP4
                          </span>
                          <span aria-hidden="true">·</span>
                          <span
                            data-design-text-token="label-sm"
                            className="font-label text-label-sm tabular-nums"
                          >
                            2160p
                          </span>
                          <span aria-hidden="true">·</span>
                          <span
                            data-design-text-token="label-sm"
                            className="font-label text-label-sm tabular-nums"
                          >
                            1.24 GB
                          </span>
                        </div>

                        <div className="flex-1 flex items-center gap-md">
                          <div className="flex-1 h-1.5 bg-surface-elevated rounded-full overflow-hidden">
                            <div
                              className="h-full bg-success rounded-full w-full"
                              role="progressbar"
                              aria-valuenow={100}
                              aria-valuemin={0}
                              aria-valuemax={100}
                            ></div>
                          </div>
                          <span
                            data-design-text-token="label-sm"
                            className="font-label text-label-sm text-success tabular-nums w-9 text-right"
                          >
                            100%
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      data-component-id="button-icon"
                      data-component-type="button"
                      data-component-variant="icon"
                      type="button"
                      aria-label="Options for Designing Precision Hardware"
                      className="inline-flex items-center justify-center w-9 h-9 rounded bg-transparent hover:bg-surface-hover text-text-muted hover:text-text-primary shrink-0 transition-colors duration-state-change"
                    >
                      <i data-lucide="more-vertical" className="w-4 h-4" aria-hidden="true"></i>
                    </button>
                  </li>
                </ul>
              </section>
            </div>
          </main>
        </div>
      </div>

      {/* <script>
    document.addEventListener('DOMContentLoaded', () => {
      if (window.lucide) {
        lucide.createIcons();
      }

      const videoBtn = document.getElementById('type-video-btn');
      const audioBtn = document.getElementById('type-audio-btn');
      const qualitySelect = document.getElementById('quality-select');
      const qualitySubtitle = document.getElementById('quality-subtitle');
      const formatPills = document.getElementById('format-pills');
      const urlInput = document.getElementById('youtube-url-input');
      const pasteBtn = document.getElementById('paste-url-btn');

      const videoQualities = [
        { value: 'best', label: 'Best available' },
        { value: '2160p', label: '2160p (4K UHD)' },
        { value: '1440p', label: '1440p (QHD)' },
        { value: '1080p', label: '1080p (Full HD)', selected: true },
        { value: '720p', label: '720p (HD)' },
        { value: '480p', label: '480p' },
        { value: '360p', label: '360p' }
      ];

      const audioQualities = [
        { value: 'best', label: 'Best available' },
        { value: '320', label: '320 kbps', selected: true },
        { value: '256', label: '256 kbps' },
        { value: '192', label: '192 kbps' },
        { value: '128', label: '128 kbps' }
      ];

      const formatsByType = {
        video: ['MP4', 'MKV', 'WEBM'],
        audio: ['MP3', 'M4A', 'WAV']
      };

      function renderFormats(type) {
        const list = formatsByType[type];
        formatPills.innerHTML = '';
        list.forEach((fmt, idx) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.dataset.format = fmt;
          btn.textContent = fmt;
          btn.className = idx === 0
            ? 'px-md py-xs rounded-sm bg-accent-subtle border border-accent-border text-accent-text font-label text-label-sm transition-colors duration-state-change'
            : 'px-md py-xs rounded-sm text-text-secondary hover:text-text-primary font-label text-label-sm transition-colors duration-state-change';
          btn.addEventListener('click', () => {
            Array.from(formatPills.children).forEach((child) => {
              child.className = 'px-md py-xs rounded-sm text-text-secondary hover:text-text-primary font-label text-label-sm transition-colors duration-state-change';
            });
            btn.className = 'px-md py-xs rounded-sm bg-accent-subtle border border-accent-border text-accent-text font-label text-label-sm transition-colors duration-state-change';
          });
          formatPills.appendChild(btn);
        });
      }

      function setMediaType(type) {
        const isVideo = type === 'video';
        videoBtn.setAttribute('aria-pressed', String(isVideo));
        audioBtn.setAttribute('aria-pressed', String(!isVideo));

        if (isVideo) {
          videoBtn.className = 'bg-accent-subtle border border-accent rounded-md px-lg py-lg flex items-center gap-md text-left transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent';
          audioBtn.className = 'bg-surface-elevated hover:bg-surface-hover border border-border-subtle rounded-md px-lg py-lg flex items-center gap-md text-left transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent';
        } else {
          audioBtn.className = 'bg-accent-subtle border border-accent rounded-md px-lg py-lg flex items-center gap-md text-left transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent';
          videoBtn.className = 'bg-surface-elevated hover:bg-surface-hover border border-border-subtle rounded-md px-lg py-lg flex items-center gap-md text-left transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent';
        }

        const options = isVideo ? videoQualities : audioQualities;
        qualitySelect.innerHTML = '';
        options.forEach((opt) => {
          const el = document.createElement('option');
          el.value = opt.value;
          el.textContent = opt.label;
          if (opt.selected) el.selected = true;
          qualitySelect.appendChild(el);
        });

        qualitySubtitle.textContent = isVideo
          ? 'Select target video resolution'
          : 'Select target audio bitrate';

        renderFormats(type);
      }

      videoBtn.addEventListener('click', () => setMediaType('video'));
      audioBtn.addEventListener('click', () => setMediaType('audio'));
      renderFormats('video');

      pasteBtn.addEventListener('click', async () => {
        try {
          const text = await navigator.clipboard.readText();
          if (text) urlInput.value = text;
        } catch {
          urlInput.value = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ';
        }
        urlInput.focus();
      });
    });
  </script> */}
    </div>
  )
}

export default App
