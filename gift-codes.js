"use strict";
(() => {
  const copyText = async (value) => {
    try { await navigator.clipboard.writeText(value); return true; } catch {}
    const input = document.createElement("textarea");
    input.value = value;
    input.style.position = "fixed";
    input.style.opacity = "0";
    document.body.append(input);
    input.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch {}
    input.remove();
    return ok;
  };
  const labels = {
    de: {title:"Giftcodes",intro:"Kostenlose Geschenkcodes für Doomsday: Last Survivors.",checked:"Zuletzt recherchiert",active:"Als gültig gemeldet",uncertain:"Unbestätigt – auf eigene Faust testen",expired:"Abgelaufen",until:"Gültig bis",noDate:"Kein verifiziertes Ablaufdatum",copy:"Kopieren",copied:"Kopiert!",copyFail:"Bitte Code manuell kopieren.",sources:"Quellen",redeem:"Codes einlösen",instructions:"Im Spiel: Profilbild → Einstellungen → Geschenkcode. Auf iOS kannst du das offizielle IGG-Portal nutzen.",portal:"Offizielles IGG-Einlöseportal",notice:"Die Gültigkeit beruht auf veröffentlichten Quellen, nicht auf einem eigenen Einlösetest. Codes sind kostenlos; Groß- und Kleinschreibung beachten.",empty:"Derzeit keine als gültig gemeldeten Codes.",loading:"Codes werden geladen …",error:"Codes konnten nicht geladen werden. Bitte aktualisiere die Seite.",locale:"de-DE"},
    en: {title:"Gift codes",intro:"Free redemption codes for Doomsday: Last Survivors.",checked:"Last researched",active:"Reported active",uncertain:"Unverified – try at your discretion",expired:"Expired",until:"Valid until",noDate:"No verified expiry date",copy:"Copy",copied:"Copied!",copyFail:"Please copy the code manually.",sources:"Sources",redeem:"Redeem codes",instructions:"In game: portrait → Settings → Gift Code. On iOS you can use the official IGG portal.",portal:"Official IGG redemption portal",notice:"Validity is based on published sources, not our own redemption test. Codes are free and case-sensitive.",empty:"No codes currently reported active.",loading:"Loading codes …",error:"Could not load codes. Please refresh the page.",locale:"en-GB"},
    nb: {title:"Gavekoder",intro:"Gratis gavekoder for Doomsday: Last Survivors.",checked:"Sist undersøkt",active:"Rapportert som aktive",uncertain:"Ubekreftet – prøv på eget initiativ",expired:"Utløpt",until:"Gyldig til",noDate:"Ingen bekreftet utløpsdato",copy:"Kopier",copied:"Kopiert!",copyFail:"Kopier koden manuelt.",sources:"Kilder",redeem:"Løs inn koder",instructions:"I spillet: profilbilde → innstillinger → gavekode. På iOS kan du bruke IGGs offisielle portal.",portal:"Offisiell innløsningsportal fra IGG",notice:"Gyldigheten bygger på publiserte kilder, ikke vår egen innløsningstest. Kodene er gratis og skiller mellom store og små bokstaver.",empty:"Ingen koder er rapportert aktive akkurat nå.",loading:"Laster koder …",error:"Kunne ikke laste kodene. Oppdater siden.",locale:"nb-NO"}
  };
  function el(tag, text, cls) {
    const node = document.createElement(tag);
    if (text != null) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  }
  function link(url, label) {
    const node = el("a", label);
    node.href = url; node.target = "_blank"; node.rel = "noopener noreferrer";
    return node;
  }
  function classify(c, now) {
    const end = c.expiresAt ? Date.parse(c.expiresAt) : NaN;
    if (c.status === "expired" || (Number.isFinite(end) && end < now)) return "expired";
    return c.status === "reported" ? "active" : "uncertain";
  }
  function render(root, lang) {
    const L = labels[lang] || labels.en;
    const host = el("section", null, "gift-page");
    root.replaceChildren(host);
    const head = el("div", null, "head");
    head.append(el("h1", L.title), el("p", L.intro));
    host.append(head);
    const body = el("div", L.loading, "gift-body");
    body.setAttribute("aria-live","polite"); host.append(body);
    const formatDate = (value, withTime) => {
      const dt = new Date(value);
      if (!Number.isFinite(dt.getTime())) return L.noDate;
      const options = {timeZone:"UTC",year:"numeric",month:"short",day:"numeric"};
      if (withTime) Object.assign(options,{hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
      return new Intl.DateTimeFormat(L.locale, options).format(dt) + (withTime ? " UTC" : "");
    };
    function card(c, group) {
      const entry = el("article",null,"gift-card gift-"+group);
      const top = el("div",null,"gift-card-top");
      top.append(el("code",c.code));
      if (group !== "expired") {
        const button = el("button",L.copy);
        button.type = "button";
        button.setAttribute("aria-label",L.copy+" "+c.code);
        button.addEventListener("click", async () => {
          const success = await copyText(c.code);
          button.textContent = success ? L.copied : L.copyFail;
          setTimeout(() => {button.textContent=L.copy},2500);
        });
        top.append(button);
      }
      entry.append(top, el("p",c.event?.[lang] || c.event?.en || "", "muted"),
        el("p", c.expiresAt ? L.until+": "+formatDate(c.expiresAt,true) : L.noDate));
      if (Array.isArray(c.sources) && c.sources.length) {
        const row = el("div",L.sources+": ","gift-sources");
        c.sources.forEach((s,i) => { 
          try { const u = new URL(s); if(u.protocol==="https:"){if(i)row.append(" · ");row.append(link(u.href,u.hostname));} } catch {}
        });
        entry.append(row);
      }
      return entry;
    }
    fetch("gift-codes.json",{cache:"no-store"}).then(r => {
      if(!r.ok) throw new Error("HTTP "+r.status); return r.json();
    }).then(data => {
      if (!host.isConnected) return;
      if (!Array.isArray(data.codes)) throw new Error("Invalid code data");
      body.replaceChildren(el("p",L.checked+": "+formatDate(data.lastChecked,false),"muted"),el("p",L.notice,"gift-notice"));
      const now = Date.now(), groups = {active:[],uncertain:[],expired:[]};
      for (const c of data.codes) if (typeof c.code === "string" && /^[A-Za-z0-9_-]+$/.test(c.code)) groups[classify(c,now)].push(c);
      groups.active.sort((a,b)=>(Date.parse(a.expiresAt)||Infinity)-(Date.parse(b.expiresAt)||Infinity));
      for (const group of ["active","uncertain","expired"]) {
        if (group!=="active" && !groups[group].length) continue;
        const section = el(group==="expired"?"details":"section",null,"gift-group");
        if(group==="expired") section.append(el("summary",L.expired+" ("+groups[group].length+")"));
        else section.append(el("h2",L[group]));
        const grid=el("div",null,"gift-grid");
        groups[group].forEach(c=>grid.append(card(c,group)));
        if (!groups[group].length) grid.append(el("p",L.empty,"muted"));
        section.append(grid);body.append(section);
      }
      const how=el("section",null,"gift-how");
      how.append(el("h2",L.redeem),el("p",L.instructions),link("https://dls.igg.com/event/code",L.portal));
      body.append(how);
    }).catch(()=>{if(host.isConnected)body.textContent=L.error;});
  }
  window.D13_GIFTS = { render, classify };
})();
