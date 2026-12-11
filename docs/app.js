"use strict";

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function addList(container, items, makeItem) {
  for (const item of items) {
    const row = element("li");
    row.append(makeItem(item));
    container.append(row);
  }
}

function readingLinks(reading) {
  const links = element("span", "", "reading-links");
  const open = element("a", reading.title);
  open.href = reading.url;
  links.append(open);
  if (reading.url.startsWith("readings/") && reading.url.endsWith(".pdf")) {
    const download = element("a", "Download PDF", "download");
    download.href = reading.url;
    download.download = "";
    download.setAttribute("aria-label", "Download PDF: " + reading.title);
    links.append(download);
  }
  return links;
}

function podcastLink(episode) {
  const link = element("a", episode.title);
  link.href = episode.url;
  return link;
}

function renderWeek(week) {
  const card = element("article", "", "week");
  const top = element("div", "", "week-meta");
  top.append(element("p", week.dates), element("span", week.status, "status"));
  const body = element("div", "", "week-body");
  body.append(element("h3", week.title));
  if (week.tasks.length) {
    const list = element("ol");
    addList(list, week.tasks, task => document.createTextNode(task));
    body.append(list);
  } else if (week.status !== "Break") {
    body.append(element("p", "No activities listed yet.", "small"));
  }
  if (week.readings.length) {
    const list = element("ul");
    addList(list, week.readings, readingLinks);
    body.append(element("h4", "Readings"), list);
  }
  if (week.videos.length) {
    const link = element("a", "Watch this week’s videos");
    link.href = "#videos";
    body.append(link);
  }
  if (week.podcasts?.length) {
    const list = element("ul");
    addList(list, week.podcasts, podcastLink);
    body.append(element("h4", "Podcasts"), list);
  }
  card.append(top, body);
  return card;
}

document.getElementById("weeks").append(...labAgenda.map(renderWeek));
const uniqueReadings = new Map();
const uniqueVideos = new Map();
const uniquePodcasts = new Map();
for (const week of labAgenda) {
  for (const reading of week.readings) uniqueReadings.set(reading.url, reading);
  for (const video of week.videos) uniqueVideos.set(video.url, video);
  for (const episode of week.podcasts ?? []) uniquePodcasts.set(episode.url, episode);
}
addList(document.getElementById("readings"), uniqueReadings.values(), readingLinks);
if (uniquePodcasts.size) {
  addList(document.getElementById("podcasts"), uniquePodcasts.values(), podcastLink);
  document.getElementById("podcasts-card").hidden = false;
}
for (const video of uniqueVideos.values()) {
  const wrapper = element("div", "", "video");
  const player = element("iframe");
  const url = new URL(video.url);
  const videoId = url.hostname === "youtu.be" ? url.pathname.slice(1)
    : url.searchParams.get("v") || url.pathname.split("/").pop();
  player.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(videoId);
  player.title = video.title;
  player.loading = "lazy";
  player.allowFullscreen = true;
  const link = element("a", video.title + " on YouTube");
  link.href = video.url;
  wrapper.append(player, link);
  document.getElementById("videos").append(wrapper);
}
for (const link of document.querySelectorAll("[data-link]")) {
  link.href = labLinks[link.dataset.link];
}

const trace = document.getElementById("trace");
const ctx = trace.getContext("2d");
if (ctx) {
  const { width, height } = trace;
  ctx.strokeStyle = "#31536b";
  ctx.lineWidth = 1;
  for (let x = 0; x <= width; x += 36) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke();
  }
  for (let y = 0; y <= height; y += 31) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke();
  }
  const peaks = [104, 116, 132, 150, 177, 307, 318, 332, 350, 378, 514, 527, 542, 561, 591];
  ctx.strokeStyle = "#a9f3d4";
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let x = 0; x <= width; x++) {
    let y = 160 + 1.2 * Math.sin(x * 1.7) + 1.6 * Math.sin(x * .29);
    peaks.forEach((peak, index) => {
      const strength = 1 - (index % 5) * .11;
      y -= 89 * strength * Math.exp(-(((x - peak) / 2.1) ** 2));
      y += 43 * strength * Math.exp(-(((x - peak - 4) / 2.8) ** 2));
    });
    if (x === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
}
