import { buildForm } from './forms.js';

self.onmessage = ({ data: { id, count } }) => {
  const form = buildForm(id, count);
  self.postMessage(form, [form.field, form.top, form.points, form.paths, form.vertices, form.indices].map((a) => a.buffer));
};
