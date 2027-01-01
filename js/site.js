(function () {
  const data = window.SONNY;
  if (!data) return;

  const featured = data.releases.find(
    (release) => release.id === data.featuredId && release.published
  );

  const featuredMount = document.getElementById("featured");
  if (featured && featuredMount) {
    featuredMount.innerHTML = "";
    const kicker = document.createElement("p");
    kicker.className = "kicker";
    kicker.textContent = "Now playing";
    const title = document.createElement("h2");
    title.textContent = featured.title;
    const player = document.createElement("div");
    player.className = "player";
    player.appendChild(makeFacade(featured.youtubeId, featured.title));
    const note = document.createElement("p");
    note.className = "note";
    note.textContent = featured.note;
    featuredMount.append(kicker, title, player, note);
  }

  const catalogue = document.getElementById("catalogue");
  if (catalogue) {
    catalogue.innerHTML = "";
    const published = data.releases.filter((release) => release.published);
    const groups = [];
    published.forEach((release) => {
      let group = groups.find((item) => item.name === release.group);
      if (!group) {
        group = { name: release.group, releases: [] };
        groups.push(group);
      }
      group.releases.push(release);
    });

    groups.forEach((group) => {
      const block = document.createElement("div");
      block.className = "release-block";
      const heading = document.createElement("h3");
      heading.className = "release-title";
      heading.textContent = group.name;
      block.appendChild(heading);

      group.releases.forEach((release) => {
        release.tracks
          .filter((track) => track.published)
          .forEach((track) => {
            block.appendChild(makeTrack(track));
          });
      });

      catalogue.appendChild(block);
    });
  }

  const stillsMount = document.getElementById("stills-grid");
  if (stillsMount) {
    stillsMount.innerHTML = "";
    data.stills.forEach((still) => {
      const figure = document.createElement("figure");
      figure.className = "still";
      const img = document.createElement("img");
      img.src = still.src;
      img.alt = still.alt;
      img.loading = "lazy";
      img.decoding = "async";
      const caption = document.createElement("figcaption");
      caption.textContent = still.caption;
      figure.append(img, caption);
      stillsMount.appendChild(figure);
    });
  }

  const channelLinks = document.querySelectorAll("[data-channel-link]");
  channelLinks.forEach((link) => {
    link.href = data.youtubeChannel;
  });

  document.querySelectorAll(".site-nav a").forEach((link) => {
    link.addEventListener("click", () => {
      document.querySelectorAll(".site-nav a").forEach((other) => {
        other.removeAttribute("aria-current");
      });
      link.setAttribute("aria-current", "true");
    });
  });

  function makeFacade(youtubeId, title) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "yt-facade";
    button.setAttribute("aria-label", "Play " + title);
    const img = document.createElement("img");
    img.src = "https://i.ytimg.com/vi/" + youtubeId + "/maxresdefault.jpg";
    img.alt = "";
    img.width = 480;
    img.height = 360;
    const play = document.createElement("span");
    play.className = "yt-play";
    play.textContent = "Play tape";
    button.append(img, play);
    button.addEventListener("click", () => {
      const iframe = document.createElement("iframe");
      iframe.src =
        "https://www.youtube-nocookie.com/embed/" +
        youtubeId +
        "?autoplay=1&rel=0";
      iframe.title = title;
      iframe.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;
      iframe.loading = "lazy";
      const player = button.parentElement;
      player.replaceChildren(iframe);
    });
    return button;
  }

  function makeTrack(track) {
    const wrap = document.createElement("article");
    wrap.className = "track";
    const button = document.createElement("button");
    button.type = "button";
    button.className = "track-toggle";
    button.setAttribute("aria-expanded", "false");
    const name = document.createElement("span");
    name.className = "track-name";
    name.textContent = track.title;
    const hint = document.createElement("span");
    hint.className = "track-hint";
    hint.textContent = "Lyrics";
    button.append(name, hint);

    const panel = document.createElement("div");
    panel.className = "track-panel";
    panel.hidden = true;
    if (track.linerNote) {
      const liner = document.createElement("p");
      liner.className = "liner";
      liner.textContent = track.linerNote;
      panel.appendChild(liner);
    }
    if (track.lyrics) {
      const lyrics = document.createElement("p");
      lyrics.className = "lyrics";
      lyrics.textContent = track.lyrics;
      panel.appendChild(lyrics);
    }

    button.addEventListener("click", () => {
      const open = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!open));
      panel.hidden = open;
      hint.textContent = open ? "Lyrics" : "Close";
    });

    wrap.append(button, panel);
    return wrap;
  }
})();
