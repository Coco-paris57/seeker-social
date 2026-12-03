import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as h from './helpers.js';

test('a reply the team writes themselves closes the request it answers, and is learned from', async () => {
  const s = await h.startServer();
  try {
    const ctx2 = h.seed();
    const team = await h.signIn(s.base);
    const guest = await h.openChat(s.base);
    const id = (await h.say(guest, 'The heating is broken, the radiators are cold and the oven does not switch off')).conversation.id;
    const open = () => h.q.all("SELECT * FROM tickets WHERE conversation_id = ? AND status = 'open'", id);
    assert.equal(open().length, 1);
    const ticket = open()[0];
    // Only an acknowledgement: the request stays.
    await team('POST', `/api/admin/conversations/${id}/reply`, { text: 'Thank you, we are looking into this and will come back to you shortly with an update.' });
    assert.equal(open().length, 1);
    // The real reply, typed in the chat: the request is closed with it as the answer.
    const reply = 'Hello, we are sorry about the heating. An engineer will come tomorrow at 10am to fix the radiators and the oven switch, and we will bring a portable heater this evening.';
    await team('POST', `/api/admin/conversations/${id}/reply`, { text: reply });
    assert.equal(open().length, 0);
    const closed = h.q.get('SELECT * FROM tickets WHERE id = ?', ticket.id);
    assert.equal(closed.status, 'closed');
    assert.equal(closed.answer, reply);
    assert.ok(!(await team('GET', '/api/admin/inbox')).json.tickets.some((t) => t.id === ticket.id));
    assert.ok(h.q.get('SELECT 1 FROM examples WHERE property_id = ? AND answer = ?', ctx2.propertyId, reply)); // kept as the team's answer for next time
  } finally {
    await s.close();
  }
});
