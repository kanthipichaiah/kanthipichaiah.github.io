import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateCommentInput,
  validateContactInput,
  buildMailtoLink,
  parseStoredComments,
  addCommentToList,
  SEED_COMMENTS,
  KANTHI_CONTACT_EMAIL,
} from './feedbackLogic';

test('validateCommentInput rejects empty/short inputs and accepts valid comment', () => {
  const bad = validateCommentInput({ author: 'A', message: 'Hi' });
  assert.equal(bad.ok, false);
  assert.ok(bad.errors.author);
  assert.ok(bad.errors.message);

  const good = validateCommentInput({
    author: 'Priya',
    location: 'Madurai',
    message: 'Tried the onion vadagam in kootan sadham, came out wonderfully!',
  });
  assert.equal(good.ok, true);
  assert.deepEqual(good.errors, {});
});

test('validateContactInput checks email format and required fields', () => {
  const invalid = validateContactInput({
    name: '',
    email: 'not-an-email',
    subject: 'Hi',
    message: 'Short',
  });
  assert.equal(invalid.ok, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.subject);
  assert.ok(invalid.errors.message);

  const valid = validateContactInput({
    name: 'Karthik',
    email: 'karthik@example.com',
    subject: 'Question about Adai batter',
    message: 'Can I soak the dhals overnight in warm weather or just 3 hours?',
  });
  assert.equal(valid.ok, true);
});

test('buildMailtoLink targets kanthi.pichaiah@gmail.com with encoded subject and body', () => {
  const link = buildMailtoLink({
    name: 'Karthik',
    email: 'karthik@example.com',
    subject: 'Sodhi recipe note',
    message: 'Thank you for sharing this recipe!',
  });
  assert.ok(link.startsWith(`mailto:${KANTHI_CONTACT_EMAIL}?subject=`));
  assert.ok(link.includes('Sodhi%20recipe%20note'));
  assert.ok(link.includes('Karthik'));
});

test('parseStoredComments falls back safely on invalid JSON and addCommentToList prepends', () => {
  const fallback = parseStoredComments('corrupt{json');
  assert.equal(fallback.length, SEED_COMMENTS.length);

  const updated = addCommentToList(
    fallback,
    'sodhi',
    { author: 'Divya', message: 'Loved this comforting gravy.' },
    '2026-12-14'
  );
  assert.equal(updated.length, SEED_COMMENTS.length + 1);
  assert.equal(updated[0].author, 'Divya');
  assert.equal(updated[0].recipeId, 'sodhi');
  assert.equal(updated[0].createdAt, '2026-12-14');
});
