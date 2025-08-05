# 🧠 Moralis Token Tracker

Script en Node.js que usa la API de Moralis para rastrear y analizar las principales billeteras que han comprado un token específico en la red BNB Smart Chain.

---

## 📌 Funcionalidad

- 🔍 Consulta de transacciones de un token.
- 📊 Ordena por volumen de compra.
- 👛 Muestra las 15 billeteras que más han comprado desde el inicio del contrato.

---

## 🛠️ Tecnologías utilizadas

| Tecnología | Versión |
|------------|---------|
| [Node.js](https://nodejs.org/) | ^18 o superior |
| [Moralis SDK](https://moralis.io/) | ^2.27.2 |
| [ethers.js](https://docs.ethers.org/) | ^6.x |
| [dotenv](https://www.npmjs.com/package/dotenv) | ^16.x |

---

## 📁 Estructura del proyecto
moralis-token-tracker/
├── index.js           # Script principal
├── .env               # Variables de entorno (IGNORADO)
├── package.json       # Configuración del proyecto
├── .gitignore         # Archivos excluidos de Git

---

## 🔐 Seguridad

> Este proyecto incluye un `.gitignore` que evita subir al repo:

- `node_modules/`
- `.env`

⚠️ **Nunca subas tu API KEY a GitHub.**

---

## 🚀 Cómo usar

1. **Clona el repositorio:**

```bash
git clone https://github.com/cesarge13/moralis-token-tracker.git
cd moralis-token-tracker

2. Instala las dependencias:
    npm install

3.	Crea tu archivo .env:
    touch .env
    MORALIS_API_KEY=tu_api_key_aqui

4. 	4.	Ejecuta el script:
    node index.js

📊 Ejemplo de salida esperada
    Top 15 buyers:
0xabc...123 compró 5,238 MOOLAH
0xdef...456 compró 3,988 MOOLAH
...


---

## ✅ Cómo guardar y subirlo a GitHub

En tu terminal (dentro de la carpeta del proyecto):

```bash
git add README.md
git commit -m "Agrega README completo con documentación"
git push