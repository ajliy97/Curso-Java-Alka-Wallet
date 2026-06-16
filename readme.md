# 💳 Alka Wallet

Proyecto desarrollado como parte del **Bootcamp Desarrollo Fullstack Java Trainee**.

Aplicación web que simula el funcionamiento básico de una billetera digital permitiendo iniciar sesión, consultar saldo, realizar depósitos, enviar dinero y visualizar el historial de movimientos.

---

## 📌 Descripción

Alka Wallet es una aplicación construida utilizando tecnologías web orientadas al desarrollo front-end y manejo de datos locales.

El objetivo del proyecto fue aplicar conceptos de:

✅ Manipulación del DOM
✅ Eventos con JavaScript y jQuery
✅ Persistencia de datos con Local Storage
✅ Diseño responsivo
✅ Organización de vistas y navegación entre pantallas

---

## 🚀 Funcionalidades

### 🔐 Inicio de sesión

- Acceso mediante formulario de autenticación.
- Navegación hacia el menú principal.

### 📊 Menú principal

- Visualización del balance actual.
- Acceso a las distintas funcionalidades.

### 💰 Depósitos

- Registro de depósitos.
- Actualización automática del saldo.
- Almacenamiento del movimiento.

### 💸 Transferencias

- Envío de dinero a destinatarios.
- Creación de nuevos contactos mediante modal.
- Validación de datos ingresados.
- Actualización del balance.

### 📄 Últimos movimientos

- Historial de operaciones realizadas.
- Visualización de detalles.
- Filtro por:
  - Depósitos
  - Transferencias

### 💾 Persistencia de datos

Uso de **Local Storage** para almacenar:

- Balance del usuario.
- Historial de movimientos.
- Lista de destinatarios.

---

## 🛠 Tecnologías utilizadas

- 🌐 HTML5
- 🎨 CSS3
- ⚙️ JavaScript
- 🧩 jQuery
- 🅱️ Bootstrap 4.6
- 💾 Local Storage

---

## 📁 Estructura del proyecto

```plaintext
Alka-Wallet/
│
├── index.html
├── login.html
├── menu.html
├── deposit.html
├── sendmoney.html
├── transactions.html
├── script.js
├── styles.css
└── README.md
```

---

## ▶️ Instalación y ejecución

### 1. Clonar repositorio

```bash
git clone <url-del-repositorio>
```

### 2. Abrir proyecto

```bash
cd Alka-Wallet
```

### 3. Ejecutar aplicación

Se recomienda ejecutar mediante servidor local.

Opción con **Live Server**:

1. Abrir el proyecto en VS Code.
2. Instalar la extensión Live Server.
3. Seleccionar **Open with Live Server**.

O ejecutar con Python:

```bash
python -m http.server 5500
```

Abrir:

```plaintext
http://localhost:5500
```

---

## ✅ Validaciones implementadas

- Campos obligatorios.
- Validación de formularios.
- Restricciones de longitud.
- Validación de CBU.
- Validación de alias.
- Control de montos.

---

## 🎯 Objetivo del proyecto

Desarrollar una solución práctica que simule operaciones de una billetera digital aplicando fundamentos del desarrollo Fullstack y fortaleciendo el trabajo con interfaces web dinámicas.

---

## 👨‍💻 Autor

Proyecto realizado por **Adrian Portelles** como parte del proceso formativo del **Bootcamp Desarrollo Fullstack Java Trainee**.
