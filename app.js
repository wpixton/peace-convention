/* Layout and behavior. To change words on the site, edit data.js instead. */
(function () {
  "use strict";

  var main = document.getElementById("main");
  var C = window.CONVENTION;

  if (!C) {
    main.innerHTML = '<p class="notice">The schedule could not load. ' +
      "(If you just edited data.js, look for a missing quote or comma.)</p>";
    return;
  }

  var TZ = "America/Denver";
  var trackFilter = "all";
  var listScroll = 0;

  // ---------- small helpers ----------
  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function minutes(hhmm) {
    var p = hhmm.split(":");
    return Number(p[0]) * 60 + Number(p[1]);
  }
  function clock(hhmm) {
    var m = minutes(hhmm), h = Math.floor(m / 60), mm = m % 60;
    return ((h % 12) || 12) + ":" + (mm < 10 ? "0" : "") + mm + (h < 12 ? " AM" : " PM");
  }
  function timeLabel(s) {
    if (s.allDay) return "All day";
    if (s.dropIn) return "From " + clock(s.start);
    if (!s.end) return clock(s.start);
    return clock(s.start) + " – " + (s.approx ? "~" : "") + clock(s.end);
  }
  function byId(list, id) {
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function daySessions(day) {
    return C.sessions.filter(function (s) { return s.day === day.id; })
      .sort(function (a, b) { return minutes(a.start) - minutes(b.start); });
  }
  function hasTracks(day) {
    return daySessions(day).some(function (s) { return s.track; });
  }
  function longDate(day) {
    return new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", timeZone: "UTC" })
      .format(new Date(day.date + "T12:00:00Z"));
  }
  function shortDate(day) {
    return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" })
      .format(new Date(day.date + "T12:00:00Z"));
  }

  // Unconfirmed names are never shown; they appear as "TBA".
  function people(s) {
    var out = [], seen = {};
    (s.presenters || []).forEach(function (p) {
      if (typeof p === "string") p = { name: p };
      var name = p.confirmed === false ? "TBA" : (p.name || "TBA");
      var text = p.role ? (p.role === "With" ? "With " : p.role + ": ") + name : name;
      if (!seen[text]) { seen[text] = true; out.push(text); }
    });
    return out;
  }

  // Session page: each name, plus title, background and link when the data has them.
  function peopleDetail(s) {
    var seen = {};
    return (s.presenters || []).map(function (p) {
      var text = people({ presenters: [p] })[0];
      if (seen[text]) return "";
      seen[text] = true;
      var shown = typeof p === "object" && p.confirmed !== false && p.name;
      var extra = !shown ? "" :
        (p.title ? '<span class="who-info">' + esc(p.title) + "</span>" : "") +
        (p.about ? '<span class="who-info">' + esc(p.about) + "</span>" : "") +
        (/^https:\/\//.test(p.link || "") ?
          '<a class="who-info" href="' + esc(p.link) + '" target="_blank" rel="noopener">More about ' + esc(p.name) + "</a>" : "");
      return '<div class="who">' + esc(text) + extra + "</div>";
    }).join("");
  }

  // ---------- current time in Denver ----------
  function denverNow() {
    // For previewing: add ?now=2027-02-20T09:45 to the address.
    var fake = /[?&]now=(\d{4}-\d\d-\d\d)T(\d\d:\d\d)/.exec(location.search);
    if (fake) return { date: fake[1], min: minutes(fake[2]) };
    var parts = {};
    new Intl.DateTimeFormat("en-CA", {
      timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", hourCycle: "h23"
    }).formatToParts(new Date()).forEach(function (p) { parts[p.type] = p.value; });
    return {
      date: parts.year + "-" + parts.month + "-" + parts.day,
      min: Number(parts.hour) * 60 + Number(parts.minute)
    };
  }
  // True from the first morning until the last day's end.
  function duringConvention(now) {
    var first = C.days[0], last = C.days[C.days.length - 1];
    if (now.date < first.date || now.date > last.date) return false;
    return !(now.date === last.date && now.min >= minutes(last.ends));
  }

  // When a session has no end time, assume it runs until the next thing starts.
  // This is only used for "Happening now"; it is never displayed.
  function assumedEnd(s, day) {
    if (s.end) return minutes(s.end);
    if (s.dropIn) return minutes(day.ends);
    var start = minutes(s.start), end = minutes(day.ends);
    daySessions(day).forEach(function (o) {
      var t = minutes(o.start);
      var relevant = !o.dropIn && (!s.track || !o.track || o.track === s.track);
      if (relevant && t > start && t < end) end = t;
    });
    return end;
  }
  function isLive(s, day, min) {
    if (min < minutes(s.start) || min >= assumedEnd(s, day)) return false;
    return !(s.closed && min >= minutes(s.closed.from) && min < minutes(s.closed.to));
  }

  // ---------- pieces ----------
  function card(s, opts) {
    var track = s.track && byId(C.tracks, s.track);
    var who = people(s);
    var tag = track ? track.label + " · " + track.name : s.tag;
    return '<li><a class="card ' + (s.track || "all") + '" href="#/session/' + esc(s.id) + '">' +
      (tag ? '<span class="tag">' + esc(tag) + "</span>" : "") +
      '<span class="title">' + esc(s.title) + "</span>" +
      '<span class="meta">' + (opts && opts.day ? esc(opts.day) + " · " : "") +
        esc(timeLabel(s)) + " · " + esc(s.room || "TBA") + "</span>" +
      (who.length ? '<span class="meta">' + esc(who.join(", ")) + "</span>" : "") +
      (track && track.limited ? '<span class="limited">Limited participation</span>' : "") +
      "</a></li>";
  }
  function cards(list, opts) {
    return '<ul class="cards">' + list.map(function (s) { return card(s, opts); }).join("") + "</ul>";
  }

  function nowSection() {
    var now = denverNow();
    if (!duringConvention(now)) return "";
    var live = [], next = [], nextDay = null;
    C.days.forEach(function (day) {
      if (day.date === now.date) {
        live = daySessions(day).filter(function (s) { return isLive(s, day, now.min); });
      }
      if (!next.length && day.date >= now.date) {
        var upcoming = daySessions(day).filter(function (s) {
          return day.date > now.date || minutes(s.start) > now.min;
        });
        if (upcoming.length) {
          var first = upcoming[0].start;
          next = upcoming.filter(function (s) { return s.start === first; });
          nextDay = day;
        }
      }
    });
    var timed = live.filter(function (s) { return !s.dropIn; });
    var open = live.filter(function (s) { return s.dropIn; });
    var html = '<section class="now" aria-label="Happening now and up next"><h2>Happening now</h2>';
    html += timed.length ? cards(timed) : '<p class="quiet">No scheduled session right now.</p>';
    if (open.length) {
      html += '<p class="also">Also open: ' + open.map(function (s) {
        return '<a href="#/session/' + esc(s.id) + '">' + esc(s.title) + "</a>";
      }).join(" ") + "</p>";
    }
    if (next.length) {
      var later = nextDay.date !== now.date ? nextDay.label + " " : "";
      html += "<h2>Up next · " + esc(later + clock(next[0].start)) + "</h2>" + cards(next);
    }
    return html + "</section>";
  }

  function surveyButton(label, url) {
    if (/^https?:\/\//i.test(url || "")) {
      return '<a class="button" href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(label) + "</a>";
    }
    return '<span class="button disabled">' + esc(label) + ": Coming soon</span>";
  }
  function surveys() {
    return '<section class="surveys" aria-label="Surveys">' +
      "<div><p>Haven’t taken it yet?</p>" + surveyButton("Pre-convention survey", C.surveys.pre) + "</div>" +
      "<div><p>At the end of the convention</p>" + surveyButton("Post-convention survey", C.surveys.post) + "</div>" +
      "</section>";
  }

  // ---------- schedule page ----------
  function timeline(day) {
    var list = daySessions(day);
    if (hasTracks(day) && trackFilter !== "all") {
      list = list.filter(function (s) {
        return trackFilter === "everyone" ? !s.track : (!s.track || s.track === trackFilter);
      });
    }
    var html = "";
    var dropIns = list.filter(function (s) { return s.dropIn; });
    if (dropIns.length) {
      html += '<section class="slot"><h3>Drop in any time</h3>' + cards(dropIns) + "</section>";
    }
    var timed = list.filter(function (s) { return !s.dropIn; });
    var starts = timed.map(function (s) { return s.start; })
      .filter(function (t, i, a) { return a.indexOf(t) === i; });
    starts.forEach(function (start) {
      var group = timed.filter(function (s) { return s.start === start; });
      // Longer sessions that started earlier and are still going.
      var running = timed.filter(function (s) {
        return s.end && minutes(s.start) < minutes(start) && minutes(s.end) > minutes(start);
      });
      html += '<section class="slot"><h3>' + esc(clock(start)) +
        (group.length > 1 ? ' <span class="count">' + group.length + " sessions at the same time</span>" : "") +
        "</h3>" + cards(group);
      if (running.length) {
        html += '<p class="also">Still going: ' + running.map(function (s) {
          return '<a href="#/session/' + esc(s.id) + '">' + esc(s.title) +
            " (until " + (s.approx ? "~" : "") + esc(clock(s.end)) + ")</a>";
        }).join(" ") + "</p>";
      }
      html += "</section>";
    });
    if (day.showDayEnd) html += '<p class="day-end">' + esc(clock(day.ends)) + " · Day ends</p>";
    return html;
  }

  function chips(day) {
    if (!hasTracks(day)) return "";
    var options = [{ id: "all", text: "All" }, { id: "everyone", text: "Everyone" }]
      .concat(C.tracks.map(function (t) { return { id: t.id, text: t.label + ": " + t.name }; }));
    var note = trackFilter !== "all" && trackFilter !== "everyone"
      ? '<p class="quiet">Showing this track, plus sessions for everyone.</p>' : "";
    if (C.trackTip) note = '<p class="tip">' + esc(C.trackTip) + "</p>" + note;
    return '<div class="filter" role="group" aria-label="Filter by track">' + options.map(function (o) {
      return '<button type="button" data-track="' + esc(o.id) + '" aria-pressed="' +
        (trackFilter === o.id) + '">' + esc(o.text) + "</button>";
    }).join("") + "</div>" + note;
  }

  function schedulePage(day) {
    var tabs = '<nav class="tabs" aria-label="Day">' + C.days.map(function (d) {
      return '<a href="#/' + esc(d.id) + '"' + (d.id === day.id ? ' aria-current="page"' : "") + ">" +
        esc(d.label) + "<small>" + esc(shortDate(d)) + "</small></a>";
    }).join("") + "</nav>";
    return '<div id="now">' + nowSection() + "</div>" + surveys() + tabs +
      "<h2>" + esc(longDate(day)) + "</h2>" +
      (C.timeNote ? '<p class="tip">' + esc(C.timeNote) + "</p>" : "") + chips(day) + timeline(day);
  }

  // ---------- session page ----------
  function handoutLinks(s) {
    var items = (s.handouts || []).map(function (h) {
      var url = "";
      if (h.file) url = "handouts/" + encodeURIComponent(s.id) + "/" + encodeURIComponent(h.file);
      else if (/^https:\/\//i.test(h.drive || "")) url = h.drive;
      if (!url) return "";
      return '<li><a class="button" href="' + esc(url) + '" target="_blank" rel="noopener">' +
        esc(h.title || h.file || "Handout") + "<small>" + (h.file ? "PDF" : "Google Drive") + "</small></a></li>";
    }).join("");
    return items ? '<ul class="handouts">' + items + "</ul>" : '<p class="quiet">Handouts coming soon</p>';
  }

  function sessionPage(s) {
    var day = byId(C.days, s.day);
    var track = s.track && byId(C.tracks, s.track);
    var who = people(s);
    var tag = track ? track.label + " · " + track.name : s.tag;
    return '<p><a class="back" href="#/' + esc(day.id) + '">← ' + esc(day.label) + " schedule</a></p>" +
      '<article class="detail ' + (s.track || "all") + '">' +
      (tag ? '<p class="tag">' + esc(tag) + "</p>" : "") +
      "<h1>" + esc(s.title) + "</h1>" +
      (track && track.limited ? '<p class="limited">Limited participation</p>' : "") +
      "<dl><dt>When</dt><dd>" + esc(longDate(day)) + "<br>" + esc(timeLabel(s)) + "</dd>" +
      "<dt>Where</dt><dd>" + esc(s.room || "TBA") + "</dd>" +
      (who.length ? "<dt>Who</dt><dd>" + peopleDetail(s) + "</dd>" : "") +
      "</dl>" +
      (track && track.note ? '<p class="tip">' + esc(track.note) + "</p>" : "") +
      "<h2>About</h2><p>" + esc(s.about || "Details coming soon") + "</p>" +
      (s.note ? "<p>" + esc(s.note) + "</p>" : "") +
      "<h2>Handouts</h2>" + handoutLinks(s) +
      '<button type="button" class="button secondary" id="share">Share this session</button>' +
      '<p class="quiet" id="share-status" role="status"></p>' +
      "</article>" + surveys();
  }

  // ---------- routing ----------
  function route() {
    var hash = location.hash.replace(/^#\/?/, "");
    var match = /^session\/(.+)$/.exec(hash);
    if (match) {
      var s = byId(C.sessions, match[1]);
      return s ? { session: s } : { missing: true };
    }
    var day = byId(C.days, hash);
    if (!day) {
      var today = denverNow().date;
      day = C.days.filter(function (d) { return d.date === today; })[0] || C.days[0];
    }
    return { day: day };
  }

  function render() {
    var r = route();
    if (r.session) {
      main.innerHTML = sessionPage(r.session);
      document.title = r.session.title + " · " + C.name;
    } else if (r.missing) {
      main.innerHTML = '<p class="notice">That session wasn’t found. <a href="#/">See the full schedule</a>.</p>';
      document.title = C.name;
    } else {
      main.innerHTML = schedulePage(r.day);
      document.title = C.name + " · Schedule";
    }
  }

  var wasSession = false;
  window.addEventListener("hashchange", function () {
    var isSession = !!route().session;
    render();
    // Coming back from a session returns you to where you were in the list.
    window.scrollTo(0, !isSession && wasSession ? listScroll : 0);
    wasSession = isSession;
    main.focus({ preventScroll: true });
  });

  main.addEventListener("click", function (event) {
    if (event.target.closest('a[href^="#/session/"]') && !route().session) listScroll = window.scrollY;

    var chip = event.target.closest("button[data-track]");
    if (chip) {
      trackFilter = chip.getAttribute("data-track");
      var y = window.scrollY;
      render();
      window.scrollTo(0, y);
      main.querySelector('button[data-track="' + trackFilter + '"]').focus({ preventScroll: true });
    }

    if (event.target.id === "share") {
      var status = document.getElementById("share-status");
      var url = location.origin + location.pathname + location.hash;
      var fallback = function () { status.textContent = "Copy this link: " + url; };
      if (navigator.share) {
        navigator.share({ title: document.title, url: url }).catch(function () {});
      } else if (navigator.clipboard) {
        navigator.clipboard.writeText(url).then(function () { status.textContent = "Link copied."; }, fallback);
      } else {
        fallback();
      }
    }
  });

  // "Skip to content" must not change the address, which the pages rely on.
  document.getElementById("skip").addEventListener("click", function (event) {
    event.preventDefault();
    main.focus();
  });

  // Keep "Happening now" current without moving the rest of the page.
  function refreshNow() {
    var box = document.getElementById("now");
    if (!box) return;
    var html = nowSection();
    if (box.dataset.html !== html) { box.innerHTML = html; box.dataset.html = html; }
  }
  setInterval(refreshNow, 30000);
  document.addEventListener("visibilitychange", function () { if (!document.hidden) refreshNow(); });

  document.getElementById("site-name").textContent = C.name;
  document.getElementById("site-logos").innerHTML = (C.logos || []).map(function (l) {
    return '<img src="' + esc(l.file) + '" alt="' + esc(l.alt || "") + '">';
  }).join("");
  document.getElementById("site-dates").textContent =
    C.days.map(longDate).join(" & ") + ", " + C.days[0].date.slice(0, 4);
  var tel = C.contact.phone.replace(/[^\d+]/g, "");
  document.getElementById("footer").innerHTML =
    "<h2>Questions? Contact us</h2>" +
    '<a class="button" href="tel:+1' + esc(tel) + '">Call ' + esc(C.contact.phone) + "</a>" +
    '<a class="button" href="mailto:' + esc(C.contact.email) + '">Email ' + esc(C.contact.email) + "</a>";

  wasSession = !!route().session;
  render();
})();
