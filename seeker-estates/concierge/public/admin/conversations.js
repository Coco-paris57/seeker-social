// Conversations: searchable list and the thread view (take over, reply, erase).
import { api, attachmentsView, autoGrow, busy, button, chip, confirmDialog, fill, guestLabel, h, icon, isEnglish, loadError, loading, reconcile, showError, stayDate, fullTime, timeEl, toast, translateControl, uid, moodChip, MOODS } from './lib.js';
import { approvalCard, ticketCard } from './inbox.js';
import { inbox } from './state.js';
import { careSection } from './care.js';
import { attachControl, CHANNEL_TEXT_ONLY } from './attach.js';

const STAGES = { enquiry: 'Enquiry · not booked', before_arrival: 'Before arrival', during_stay: 'During stay', after_stay: 'After stay' };
const CHANNELS = { web: 'Web chat', smoobu: 'Booking channel message' };
const ROLE_LABELS = { guest: 'Guest', assistant: 'Assistant', team: 'Team' };

/** Status chips for one message: how it reached (or did not reach) the guest. */
function messageChips(m) {
  const chips = [];
  if (m.status === 'rejected') chips.push(chip('Rejected, not sent', { tone: 'danger', icon: 'x' }));
  if (m.status === 'withheld') chips.push(chip(`Not sent · ${m.withheldReason || 'already covered in the conversation'}`, { tone: 'warn', icon: 'x' }));
  if (m.kind === 'holding') chips.push(chip('Holding note', { icon: 'clock' }));
  if (m.history) chips.push(chip('From before this booking was confirmed', { icon: 'clock' }));
  if (m.external) chips.push(chip(m.learned ? 'Sent outside the app · learned from' : 'Sent outside the app', { icon: 'external' }));
  if (m.kind === 'scheduled') chips.push(chip('Scheduled message', { icon: 'clock' }));
  if (m.kind === 'urgent' && m.status === 'sent') chips.push(chip('Urgent reply, sent automatically', { tone: 'danger', icon: 'alert' }));
  if (m.kind === 'relay') chips.push(chip(m.authorName ? `Team answer from ${m.authorName}` : 'Team answer', { icon: 'user' }));
  if (m.automatic && m.kind !== 'urgent') chips.push(chip('Sent automatically', { tone: 'brand', icon: 'bolt' }));
  if (m.edited) chips.push(chip(`Edited by ${m.authorName || 'the team'}`, { tone: 'warn', icon: 'edit' }));
  else if (m.role === 'assistant' && m.kind === 'answer' && m.status === 'sent' && !m.automatic && m.authorName) chips.push(chip(`Approved by ${m.authorName}`, { tone: 'ok', icon: 'check' }));
  if (m.deliveryError) chips.push(chip(`Not delivered: ${m.deliveryError}`, { tone: 'danger', icon: 'alert' }));
  return chips;
}

function messageEl(m, conversation, onChange) {
  // A pending draft is shown as the same approval card as in the inbox.
  if (m.status === 'pending') {
    return h('li', { class: 'msg msg-pending' },
      h('p', { class: 'msg-who' }, chip('Draft waiting for approval', { tone: 'warn', icon: 'clock' }), ' ', timeEl(m.at)),
      approvalCard({ draft: m, conversation }, { inThread: true, onDone: onChange }));
  }
  const who = m.role === 'team' && m.authorName ? `Team · ${m.authorName}` : ROLE_LABELS[m.role];
  const chips = messageChips(m);
  return h('li', { class: `msg msg-${m.role}${m.status === 'rejected' || m.status === 'withheld' ? ' msg-rejected' : ''}` },
    h('p', { class: 'msg-who' }, h('strong', null, who), ' ', timeEl(m.sentAt || m.at)),
    m.text && h('div', { class: 'bubble' }, h('p', { class: 'pre' }, m.text)),
    // Guest messages and replies in another language can be read in English.
    m.text && !isEnglish(conversation.language) && translateControl(m.text),
    attachmentsView(m.attachments, { links: m.links, label: m.role === 'guest' ? 'Photo from the guest' : 'Picture from the knowledge base' }),
    chips.length ? h('p', { class: 'msg-chips' }, chips) : null,
    m.english && h('details', { class: 'original' }, h('summary', null, 'Show the English version the team agreed'), h('p', { class: 'pre' }, m.english)),
    m.edited && m.original && h('details', { class: 'original' }, h('summary', null, 'Show the original draft'), h('p', { class: 'pre' }, m.original)));
}

/** One conversation: header, take-over bar, messages, details panel and the reply box. */
function threadPane(id, { onGone }) {
  const title = h('h1', { tabIndex: -1 }, 'Conversation');
  const headChips = h('p', { class: 'thread-chips' });
  const sub = h('p', { class: 'thread-sub' });
  const detailsId = uid('details');
  const detailsBtn = h('button', { type: 'button', class: 'btn btn-secondary btn-small details-toggle', 'aria-expanded': 'false', 'aria-controls': detailsId }, icon('info', 18), h('span', null, 'Details'));
  const takeover = h('div', { class: 'takeover' });
  const readBar = h('div', { class: 'read-bar' });
  let showRejected = false;
  const rejectedToggle = h('button', { type: 'button', class: 'link-button rejected-toggle', hidden: true, onclick: () => { showRejected = !showRejected; load(); } });
  const summaryBox = h('div', { class: 'chat-summary', hidden: true });
  // A check-in message for an unhappy guest: proposed by the assistant, sent only if the team schedules it.
  const followBox = h('div', { class: 'follow-up', hidden: true });
  // Gifts, favours and notes the assistant suggests for this guest.
  const careBox = h('div', { class: 'care-box', hidden: true });
  let careShown = null;
  function renderCare(list = []) {
    const signature = list.map((a) => `${a.id}|${a.title}|${a.why}`).join('\n');
    if (signature === careShown || (careShown && careBox.contains(document.activeElement))) return; // do not disturb someone editing
    careShown = signature;
    careBox.hidden = !list.length;
    fill(careBox, careSection(list, { after: () => { careShown = null; inbox.refresh(); load(); } }));
  }
  let followShown = null;
  const wide = () => innerWidth >= 900; // on a phone it starts folded, so the messages stay in view
  const localInput = (iso) => { const d = new Date(iso); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16); };
  function renderFollowUp(c) {
    const f = c.followUp;
    const signature = f ? `${f.status}|${f.at}|${f.text}|${f.note}` : '';
    if (signature === followShown || (followShown && followBox.contains(document.activeElement))) return; // do not disturb someone editing
    followShown = signature;
    followBox.hidden = !f;
    if (!f) return fill(followBox);
    const act = (btn, method, body) => busy(btn, async () => {
      try {
        const out = await api(`/conversations/${id}/followup`, { method, body });
        followShown = null;
        renderFollowUp(out.conversation);
        toast(method === 'DELETE' ? (f.status === 'scheduled' ? 'Cancelled' : 'Dismissed') : 'Scheduled', { kind: 'ok' });
      } catch (err) {
        showError(err);
      }
    });
    if (f.status === 'scheduled') {
      const cancel = button('Cancel', { icon: 'x', small: true });
      cancel.addEventListener('click', () => act(cancel, 'DELETE', {}));
      return fill(followBox, h('details', { open: wide() },
        h('summary', { class: 'label' }, icon('clock', 16), `Check-in message scheduled for ${fullTime(f.at)}`),
        h('p', { class: 'pre' }, f.text),
        h('div', { class: 'actions' }, cancel)));
    }
    const text = autoGrow(h('textarea', { rows: 3, value: f.text, 'aria-label': 'Check-in message' }));
    const at = h('input', { type: 'datetime-local', value: localInput(f.at), 'aria-label': 'Send at' });
    const schedule = button('Schedule', { variant: 'primary', icon: 'clock', small: true });
    const dismiss = button('Dismiss', { icon: 'x', small: true });
    schedule.addEventListener('click', () => act(schedule, 'POST', { text: text.value, at: at.value ? new Date(at.value).toISOString() : '' }));
    dismiss.addEventListener('click', () => act(dismiss, 'DELETE', {}));
    return fill(followBox, h('details', { open: wide() || !!f.note },
      h('summary', { class: 'label' }, icon('bot', 16), 'Suggested check-in message · tap to review'),
      h('p', { class: 'hint' }, 'Nothing is sent unless you schedule it.'),
      f.note && h('p', { class: 'note' }, icon('alert', 16), f.note),
      text,
      !isEnglish(c.language) && translateControl(() => text.value, { label: 'Translate to English' }),
      h('div', { class: 'follow-when' }, h('span', null, 'Send at'), at),
      h('div', { class: 'actions' }, schedule, dismiss)));
  }
  const list = h('ol', { class: 'messages', 'aria-label': 'Messages' });
  const writing = h('p', { class: 'typing-note', role: 'status', hidden: true }, h('span', null, h('i'), h('i'), h('i')), 'The assistant is writing a draft…');
  const scroller = h('div', { class: 'thread-scroll', tabIndex: 0, role: 'region', 'aria-label': 'Message history' }, loading('Loading the conversation'), list, writing);
  const details = h('aside', { class: 'thread-details', id: detailsId, 'aria-label': 'Guest details and requests' });

  const replyId = uid('reply');
  const replyBox = autoGrow(h('textarea', { id: replyId, rows: 1, maxLength: 4000, placeholder: 'Write to the guest' }));
  const sendBtn = button('Send', { variant: 'primary', icon: 'send', type: 'submit' });
  const composerNote = h('p', { class: 'hint' });
  // Shown when the guest writes in another language: type in English, send in theirs.
  const sendTranslated = button('Send translated', { icon: 'chat', small: true, hidden: true });
  const attachSlot = h('div');
  let attach = null; // built once the chat's channel is known
  const composer = h('form', { class: 'composer' },
    h('label', { htmlFor: replyId, class: 'visually-hidden' }, 'Your message to the guest'),
    h('div', { class: 'composer-row' }, replyBox, sendBtn), h('div', { class: 'actions' }, sendTranslated), attachSlot, composerNote);

  // On a phone the messages get the whole screen: one status line under the name, and everything
  // else (chips, summary, check-in, read and take-over actions, stay details) in a sheet behind "i".
  const narrow = innerWidth < 900;
  const statusLine = h('p', { class: 'thread-status' });
  const closeSheet = h('button', { type: 'button', class: 'icon-btn', 'aria-label': 'Close details' }, icon('x'));
  const backdrop = h('div', { class: 'sheet-backdrop' });
  const el = narrow
    ? h('section', { class: 'thread thread-phone', 'aria-label': 'Conversation' },
      h('header', { class: 'thread-head' },
        h('a', { class: 'back-link', href: '#/conversations', 'aria-label': 'All conversations' }, icon('back', 22)),
        h('div', { class: 'thread-title' }, title, statusLine),
        detailsBtn),
      h('div', { class: 'thread-main' }, scroller),
      composer,
      backdrop,
      h('div', { class: 'chat-sheet', id: detailsId, role: 'dialog', 'aria-label': 'Guest and stay' },
        h('div', { class: 'chat-sheet-head' }, h('strong', null, 'Guest and stay'), closeSheet),
        headChips, sub, summaryBox, careBox, followBox, readBar, takeover, details))
    : h('section', { class: 'thread', 'aria-label': 'Conversation' },
      h('header', { class: 'thread-head' },
        h('a', { class: 'back-link', href: '#/conversations' }, icon('back', 18), 'All conversations'),
        h('div', { class: 'thread-head-row' }, h('div', null, title, headChips), detailsBtn),
        sub, summaryBox),
      // The messages get the height; the suggested check-in, the chat actions and the stay sit in the column beside them.
      h('div', { class: 'thread-main' }, scroller, h('div', { class: 'thread-side' }, careBox, followBox, readBar, takeover, details)),
      composer);
  if (narrow) { details.removeAttribute('id'); detailsBtn.setAttribute('aria-label', 'Guest and stay'); }

  const toggleDetails = (open = !el.classList.contains('show-details')) => {
    el.classList.toggle('show-details', open);
    detailsBtn.setAttribute('aria-expanded', String(open));
    if (narrow && open) closeSheet.focus();
  };
  detailsBtn.addEventListener('click', () => toggleDetails());
  closeSheet.addEventListener('click', () => { toggleDetails(false); detailsBtn.focus(); });
  backdrop.addEventListener('click', () => toggleDetails(false));
  el.addEventListener('keydown', (e) => { if (e.key === 'Escape' && narrow && el.classList.contains('show-details')) toggleDetails(false); });

  const openTickets = new Set();
  let first = true;

  function renderHead(c) {
    title.textContent = guestLabel(c.guestName);
    fill(headChips,
      c.verified ? chip('Verified guest', { tone: 'ok', icon: 'shield' }) : chip('Not verified', { icon: 'help' }),
      STAGES[c.stage] && chip(STAGES[c.stage], { icon: 'clock' }),
      chip(CHANNELS[c.channel] || c.channel, { icon: 'chat' }),
      c.stay && (c.stay.checkinCompleted ? chip('Check-in form completed', { tone: 'ok', icon: 'check' }) : c.stay.checkinLink ? chip('Check-in form not completed', { tone: 'warn', icon: 'clock' }) : null),
      moodChip(c.mood));
    // The one line a phone shows under the name.
    fill(statusLine,
      [STAGES[c.stage], c.stay && (c.stay.checkinCompleted ? 'Form done' : c.stay.checkinLink ? 'Form not done' : null), c.unread ? 'Needs a response' : null].filter(Boolean).join(' · '),
      MOODS[c.mood] && h('span', { class: `status-mood sign-${c.mood}` }, ` · ${MOODS[c.mood].label}`));
    fill(summaryBox, c.summary && h('p', null, h('strong', null, 'Where this stands: '), c.summary));
    summaryBox.hidden = !c.summary;
    renderFollowUp(c);
    fill(sub,
      c.propertyId ? h('a', { href: `#/properties/${c.propertyId}` }, c.propertyName) : 'No property',
      c.stay && ` · ${stayDate(c.stay.arrival)} to ${stayDate(c.stay.departure)}`,
      c.stay?.extras?.length ? ` · Extras: ${c.stay.extras.map((x) => `${x.title} (${x.status})`).join(', ')}` : '');
  }

  function renderTakeover(c) {
    const btn = c.botPaused
      ? button('Hand back to assistant', { variant: 'primary', icon: 'bot' })
      : button('Take over', { icon: 'user' });
    btn.addEventListener('click', () => busy(btn, async () => {
      try {
        const out = await api(`/conversations/${id}/takeover`, { method: 'POST', body: { paused: !c.botPaused } });
        toast(out.conversation.botPaused ? 'You have taken over. The assistant is paused in this chat.' : 'Handed back. The assistant is replying again.', { kind: 'ok' });
        await load();
        el.querySelector('.takeover button')?.focus();
      } catch (err) {
        showError(err);
      }
    }));
    if (!attach) {
      attach = attachControl({ disabledReason: c.channel === 'web' ? '' : CHANNEL_TEXT_ONLY });
      fill(attachSlot, attach.el);
    }
    // Read = responded. It changes by itself when a reply is sent or the guest writes; this is the manual override.
    const readBtn = button(c.unread ? 'Mark as read' : 'Mark as unread', { icon: c.unread ? 'check' : 'clock', small: true });
    readBtn.addEventListener('click', () => busy(readBtn, async () => {
      try {
        await api(`/conversations/${id}/read`, { method: 'POST', body: { read: c.unread } });
        toast(c.unread ? 'Marked as read.' : 'Marked as unread. It stays highlighted until someone replies.', { kind: 'ok' });
        await load();
      } catch (err) {
        showError(err);
      }
    }));
    // One tap for "fyi, thanks" messages: mark read and drop the assistant's suggested reply.
    const hasDraft = c.pendingDrafts > 0;
    const noReply = c.unread || hasDraft ? button('No response needed', { icon: 'x', small: true }) : null;
    noReply?.addEventListener('click', () => busy(noReply, async () => {
      try {
        const out = await api(`/conversations/${id}/no-response`, { method: 'POST' });
        toast(out.withdrawn ? 'Marked as read. The suggested reply was removed.' : 'Marked as read.', { kind: 'ok' });
        inbox.refresh();
        await load();
      } catch (err) {
        showError(err);
      }
    }));
    const archiveBtn = button(c.archived ? 'Unarchive' : 'Archive', { icon: c.archived ? 'refresh' : 'inbox', small: true });
    archiveBtn.addEventListener('click', () => busy(archiveBtn, async () => {
      try {
        await api(`/conversations/${id}/archive`, { method: 'POST', body: { archived: !c.archived } });
        toast(c.archived ? 'Back in the list.' : 'Archived. It comes back by itself if the guest writes again.', { kind: 'ok' });
        inbox.refresh();
        if (c.archived) await load();
        else onGone(); // back to the list, where it is now hidden
      } catch (err) {
        showError(err);
      }
    }));
    fill(readBar,
      c.archived ? chip('Archived', { tone: 'neutral', icon: 'inbox' })
        : c.unread ? chip('Unread: needs a response', { tone: 'warn', icon: 'clock' }) : chip('Read: responded', { tone: 'ok', icon: 'check' }),
      // "No response needed" already marks the chat read, so the plain read button only shows for "Mark as unread".
      h('div', { class: 'read-actions' }, noReply, !c.archived && !noReply && readBtn, archiveBtn));
    takeover.className = c.botPaused ? 'takeover takeover-on' : 'takeover';
    fill(takeover,
      icon(c.botPaused ? 'user' : 'bot', 20),
      h('p', null, h('strong', null, c.botPaused ? 'The team is handling this chat.' : 'The assistant is replying in this chat.'),
        c.botPaused ? ' The assistant is paused and you are notified of each guest message.' : ''),
      btn);
    const foreign = c.language && !isEnglish(c.language) ? c.language : null;
    sendTranslated.hidden = !foreign;
    if (foreign) sendTranslated.lastChild.textContent = `Send translated into ${foreign}`;
    composerNote.textContent = c.botPaused ? '' : 'The assistant is still replying here. Take over if you want it to stay quiet.';
    composerNote.hidden = c.botPaused;
  }

  function renderDetails(c, tickets) {
    const row = (label, value) => value && h('div', null, h('dt', null, label), h('dd', null, value));
    // The assistant's reading of the guest, which a team member can correct. It holds until the guest writes again.
    const moodControl = (conv) => {
      const select = h('select', { class: 'mood-select', 'aria-label': 'Set the mood' },
        !conv.mood && h('option', { value: '', selected: true }, 'Reading…'),
        Object.entries(MOODS).map(([value, m]) => h('option', { value, selected: conv.mood === value }, m.label)));
      select.addEventListener('change', async () => {
        if (!select.value) return;
        try {
          await api(`/conversations/${id}/mood`, { method: 'POST', body: { mood: select.value } });
          toast(`Mood set to ${MOODS[select.value].label.toLowerCase()}. The assistant may update it when the guest next writes.`, { kind: 'ok' });
        } catch (err) {
          showError(err);
        }
        load();
      });
      return h('span', { class: 'mood-row' }, moodChip(conv.mood), select);
    };
    const erase = button('Erase conversation', { variant: 'danger', icon: 'trash', small: true });
    erase.addEventListener('click', async () => {
      const ok = await confirmDialog({
        title: 'Erase this conversation?',
        message: `Every message in the chat with ${guestLabel(c.guestName)} will be deleted for good, for the team and for the guest. Use this for privacy requests. It cannot be undone.`,
        confirmLabel: 'Erase conversation', danger: true,
      });
      if (!ok) return;
      try {
        await api(`/conversations/${id}`, { method: 'DELETE' });
        toast('Conversation erased.', { kind: 'ok' });
        onGone();
      } catch (err) {
        showError(err);
      }
    });
    const ticketList = h('div', { class: 'stack' });
    reconcile(ticketList, tickets.slice().reverse(), {
      key: (t) => t.id,
      signature: (t) => `${t.status}|${t.answer || ''}`,
      create: (t) => ticketCard(t, { isOpen: openTickets.has(t.id), onToggle: (open) => openTickets[open ? 'add' : 'delete'](t.id), showChatLink: false }),
    });
    fill(details,
      h('h2', null, 'Guest and stay'),
      h('dl', { class: 'facts' },
        row('Mood', moodControl(c)),
        row('Online check-in', !c.stay ? h('span', { class: 'muted' }, c.verified ? 'No booking linked' : 'Not known (guest not verified)')
          : c.stay.checkinCompleted ? chip('Form completed', { tone: 'ok', icon: 'check' })
            : c.stay.checkinLink ? chip('Form not completed', { tone: 'warn', icon: 'clock' })
              : h('span', { class: 'muted' }, 'No check-in link on this booking yet')),
        row('Guest', `${guestLabel(c.guestName)}${c.verified ? ' (verified against the booking)' : ''}`),
        row('Property', c.propertyName),
        row('Stay', c.stay && `${stayDate(c.stay.arrival)} to ${stayDate(c.stay.departure)}`),
        row('Check-in / checkout', c.stay && [c.stay.checkIn, c.stay.checkOut].filter(Boolean).join(' / ')),
        row('Booked through', c.stay?.channel),
        row('Stage', STAGES[c.stage] || 'Not known (guest not verified)'),
        row('Channel', CHANNELS[c.channel] || c.channel),
        row('Language', c.language),
        row('Started', fullTime(c.createdAt))),
      h('h2', null, `Requests (${tickets.length})`),
      tickets.length ? ticketList : h('p', { class: 'muted' }, 'No requests in this conversation.'),
      rejectedToggle,
      h('h2', null, 'Privacy'),
      h('p', { class: 'muted' }, 'If the guest asks for their messages to be deleted, erase the conversation.'),
      erase);
    fill(detailsBtn.lastChild, tickets.some((t) => t.status !== 'closed') ? `Details (${tickets.filter((t) => t.status !== 'closed').length} open)` : 'Details');
  }

  async function load() {
    let data;
    try {
      data = await api(`/conversations/${id}`);
    } catch (err) {
      if (err.status === 401) return;
      if (err.status === 404) {
        fill(el, h('div', { class: 'empty' }, icon('info', 28), h('p', null, 'This conversation no longer exists. It may have been erased.'), h('a', { class: 'btn btn-secondary', href: '#/conversations' }, 'All conversations')));
      } else if (first) {
        fill(scroller, loadError(err, () => { fill(scroller, loading('Loading the conversation'), list); load(); }));
      }
      return;
    }
    const nearBottom = scroller.scrollHeight - scroller.scrollTop - scroller.clientHeight < 80;
    scroller.querySelector('.loading')?.remove();
    renderHead(data.conversation);
    renderCare(data.care);
    renderTakeover(data.conversation);
    renderDetails(data.conversation, data.tickets);
    // Rejected suggestions were never sent: hidden so the thread shows only what the guest and the team said.
    const rejected = data.messages.filter((m) => m.status === 'rejected').length;
    rejectedToggle.hidden = !rejected;
    rejectedToggle.textContent = showRejected ? 'Hide rejected suggestions' : `Show ${rejected} rejected ${rejected === 1 ? 'suggestion' : 'suggestions'}`;
    reconcile(list, showRejected ? data.messages : data.messages.filter((m) => m.status !== 'rejected'), {
      key: (m) => m.id,
      signature: (m) => `${m.status}|${m.text}|${m.deliveryError || ''}`,
      create: (m) => messageEl(m, data.conversation, load),
    });
    if (first || nearBottom) scroller.scrollTop = scroller.scrollHeight;
    first = false;
  }

  const send = (translate = false) => busy(translate ? sendTranslated : sendBtn, async () => {
    const text = replyBox.value.trim();
    if (attach && !attach.ready()) return;
    const files = attach ? attach.tokens() : [];
    if (!text && !files.length) return;
    try {
      await api(`/conversations/${id}/reply`, { method: 'POST', body: { text, ...(files.length ? { attachments: files } : {}), ...(translate && text ? { translate: true } : {}) } });
      attach?.clear();
      replyBox.value = '';
      replyBox.dispatchEvent(new Event('input'));
      await load();
      scroller.scrollTop = scroller.scrollHeight;
      replyBox.focus();
    } catch (err) {
      showError(err, () => send(translate));
    }
  });
  composer.addEventListener('submit', (e) => {
    e.preventDefault();
    send();
  });
  replyBox.addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) send(); });
  sendTranslated.addEventListener('click', () => send(true));

  load();
  return { el, reload: load, typing(on) { writing.hidden = !on; if (on) scroller.scrollTop = scroller.scrollHeight; } };
}

function listItem(c, activeId) {
  const flags = [
    moodChip(c.mood),
    c.botPaused && chip('Team handling', { tone: 'brand', icon: 'user' }),
    c.pendingDrafts > 0 && chip(`${c.pendingDrafts} to approve`, { tone: 'warn', icon: 'clock' }),
    c.openTickets > 0 && chip(`${c.openTickets} open ${c.openTickets === 1 ? 'request' : 'requests'}`, { tone: 'warn', icon: 'help' }),
  ].filter(Boolean);
  return h('li', null,
    h('a', { class: c.unread ? 'conv-item conv-unread' : 'conv-item', href: `#/conversations/${c.id}`, 'aria-current': c.id === activeId ? 'page' : null },
      h('span', { class: 'conv-top' },
        c.unread && h('span', { class: 'unread-dot' }, h('span', { class: 'visually-hidden' }, 'Unread, needs a response.')),
        h('strong', null, guestLabel(c.guestName)),
        c.verified && h('span', { class: 'verified-mark' }, icon('shield', 14), h('span', { class: 'visually-hidden' }, 'Verified')),
        timeEl(c.lastMessageAt)),
      h('span', { class: 'conv-prop' }, c.propertyName || 'No property'),
      c.lastMessage && h('span', { class: 'conv-last' }, `${ROLE_LABELS[c.lastMessage.role]}: ${c.lastMessage.text}`),
      flags.length ? h('span', { class: 'conv-flags' }, flags) : null));
}

/** Conversations screen: list on the left (or alone on a phone), thread on the right. */
export function conversationsView(params) {
  const searchId = uid('search');
  const search = h('input', { type: 'search', id: searchId, placeholder: 'Search guests and messages', autocomplete: 'off' });
  const propertySelect = h('select', { 'aria-label': 'Filter by property' }, h('option', { value: '' }, 'All properties'));
  const readSelect = h('select', { 'aria-label': 'Filter by read or unread' }, h('option', { value: '' }, 'All conversations'), h('option', { value: 'unread' }, 'Unread: needs a response'), h('option', { value: 'archived' }, 'Archived'));
  const list = h('ul', { class: 'conv-list' });
  const status = h('div', null, loading('Loading conversations'));
  const listPane = h('div', { class: 'conv-pane' },
    h('header', { class: 'conv-head' },
      h('h1', { tabIndex: -1 }, 'Conversations'),
      h('div', { class: 'conv-filters' },
        h('label', { htmlFor: searchId, class: 'visually-hidden' }, 'Search conversations'),
        h('div', { class: 'search-box' }, icon('search', 18), search),
        propertySelect, readSelect)),
    status, list);
  const threadSlot = h('div', { class: 'thread-slot' });
  const el = h('div', { class: 'split' }, listPane, threadSlot);

  let activeId = null;
  let thread = null;
  let requestNo = 0;

  async function loadList() {
    const mine = ++requestNo;
    const query = new URLSearchParams();
    if (search.value.trim()) query.set('q', search.value.trim());
    if (propertySelect.value) query.set('propertyId', propertySelect.value);
    if (readSelect.value) query.set(readSelect.value, '1');
    try {
      const { conversations } = await api(`/conversations?${query}`);
      if (mine !== requestNo) return; // a newer search has started
      fill(list, conversations.map((c) => listItem(c, activeId)));
      fill(status, conversations.length ? null : h('div', { class: 'empty' }, icon('chat', 28),
        h('p', null, query.toString() ? 'No conversations match.' : 'No conversations yet. They appear here when a guest writes.')));
    } catch (err) {
      if (mine === requestNo && err.status !== 401) fill(status, loadError(err, loadList));
    }
  }

  function show(id) {
    activeId = id || null;
    el.classList.toggle('has-thread', !!activeId);
    for (const a of list.querySelectorAll('.conv-item')) {
      if (a.getAttribute('href') === `#/conversations/${activeId}`) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    }
    if (!activeId) {
      thread = null;
      fill(threadSlot, h('div', { class: 'empty thread-empty' }, icon('chat', 28), h('p', null, 'Choose a conversation to read it.')));
      return;
    }
    thread = threadPane(activeId, { onGone: () => { location.hash = '#/conversations'; loadList(); } });
    fill(threadSlot, thread.el);
  }

  let timer;
  search.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(loadList, 250);
  });
  propertySelect.addEventListener('change', loadList);
  readSelect.addEventListener('change', loadList);

  api('/properties').then(({ properties }) => {
    propertySelect.append(...properties.map((p) => h('option', { value: p.id }, p.name)));
  }).catch(() => {}); // the filter is a convenience; the list still works without it

  show(params.id);
  loadList();

  return {
    el,
    update(next) { if ((next.id || null) !== activeId) show(next.id); },
    /** Live update: refresh the list, and the open thread when the event is about it. */
    onTyping(data) { if (thread && data.conversationId === activeId) thread.typing(!!data.on); },
    onEvent(type, data) {
      if (type === 'draft' || type === 'message') thread?.typing(false);
      loadList();
      if (thread && (data.conversationId == null || data.conversationId === activeId)) thread.reload();
    },
    focusTarget: () => (activeId ? threadSlot.querySelector('h1') : listPane.querySelector('h1')),
  };
}
