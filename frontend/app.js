const API_URL = "http://localhost:3000/api/usuarios";

const form = document.getElementById("userForm");
const userIdInput = document.getElementById("userId");
const nombreInput = document.getElementById("nombre");
const emailInput = document.getElementById("email");
const edadInput = document.getElementById("edad");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const formTitle = document.getElementById("formTitle");
const formMessage = document.getElementById("formMessage");
const usersTbody = document.getElementById("usersTbody");
const reloadBtn = document.getElementById("reloadBtn");

const showMessage = (text, type = "success") => {
  formMessage.textContent = text;
  formMessage.className = `message ${type}`;
  if (text) {
    setTimeout(() => {
      formMessage.textContent = "";
      formMessage.className = "message";
    }, 3500);
  }
};

const formatDate = (iso) => {
  if (!iso) return "-";
  const d = new Date(iso);
  return d.toLocaleString("es-CO", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const renderUsers = (usuarios) => {
  if (!usuarios || usuarios.length === 0) {
    usersTbody.innerHTML = `
      <tr><td colspan="6" class="empty">No hay usuarios registrados.</td></tr>
    `;
    return;
  }

  usersTbody.innerHTML = usuarios
    .map(
      (u) => `
        <tr data-id="${u.id}">
          <td>${u.id}</td>
          <td>${escapeHtml(u.nombre)}</td>
          <td>${escapeHtml(u.email)}</td>
          <td>${u.edad}</td>
          <td>${formatDate(u.creado_en)}</td>
          <td>
            <div class="row-actions">
              <button class="btn btn-edit" data-action="edit" data-id="${u.id}">Editar</button>
              <button class="btn btn-delete" data-action="delete" data-id="${u.id}">Eliminar</button>
            </div>
          </td>
        </tr>
      `,
    )
    .join("");
};

const escapeHtml = (str) =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

const loadUsers = async () => {
  try {
    const res = await fetch(API_URL);
    const json = await res.json();
    if (!json.success) throw new Error(json.message || "Error al cargar");
    renderUsers(json.data);
  } catch (error) {
    usersTbody.innerHTML = `
      <tr><td colspan="6" class="empty">Error: ${escapeHtml(error.message)}</td></tr>
    `;
  }
};

const resetForm = () => {
  form.reset();
  userIdInput.value = "";
  formTitle.textContent = "Nuevo usuario";
  submitBtn.textContent = "Guardar";
  cancelBtn.hidden = true;
};

const fillFormForEdit = async (id) => {
  try {
    const res = await fetch(`${API_URL}/${id}`);
    const json = await res.json();
    if (!json.success) throw new Error(json.message);

    const u = json.data;
    userIdInput.value = u.id;
    nombreInput.value = u.nombre;
    emailInput.value = u.email;
    edadInput.value = u.edad;

    formTitle.textContent = `Editando usuario #${u.id}`;
    submitBtn.textContent = "Actualizar";
    cancelBtn.hidden = false;
    nombreInput.focus();
  } catch (error) {
    showMessage(error.message, "error");
  }
};

const deleteUser = async (id) => {
  if (!confirm(`¿Eliminar el usuario #${id}? Esta acción no se puede deshacer.`)) {
    return;
  }
  try {
    const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    const json = await res.json();
    if (!json.success) throw new Error(json.message);
    showMessage(json.message, "success");
    if (userIdInput.value === String(id)) resetForm();
    loadUsers();
  } catch (error) {
    showMessage(error.message, "error");
  }
};

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const payload = {
    nombre: nombreInput.value.trim(),
    email: emailInput.value.trim(),
    edad: Number(edadInput.value),
  };

  const id = userIdInput.value;
  const isEdit = Boolean(id);
  const url = isEdit ? `${API_URL}/${id}` : API_URL;
  const method = isEdit ? "PUT" : "POST";

  try {
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const json = await res.json();

    if (!json.success) throw new Error(json.message);

    showMessage(json.message || "Operación exitosa", "success");
    resetForm();
    loadUsers();
  } catch (error) {
    showMessage(error.message, "error");
  }
});

usersTbody.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;
  const id = btn.dataset.id;
  if (btn.dataset.action === "edit") fillFormForEdit(id);
  if (btn.dataset.action === "delete") deleteUser(id);
});

cancelBtn.addEventListener("click", resetForm);
reloadBtn.addEventListener("click", loadUsers);

loadUsers();
