import React, { useEffect, useState } from "react";
import { API_BASE } from "./apiConfig";

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleString("es-CO");
}

function BlogSection() {
  const [posts, setPosts] = useState([]);
  const [titulo, setTitulo] = useState("");
  const [contenido, setContenido] = useState("");
  const [imagenFile, setImagenFile] = useState(null);
  const [imagenPreview, setImagenPreview] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [cargandoPost, setCargandoPost] = useState(false);

  const [comentarios, setComentarios] = useState({});
  const [nuevoComentario, setNuevoComentario] = useState({});
  const [ratingUsuario, setRatingUsuario] = useState({});

  const usuario = JSON.parse(localStorage.getItem("usuarioActual") || "null");
  const estaLogueado = !!usuario;

  const cargarPosts = () => {
    fetch(`${API_BASE}/api/blog/posts`)
      .then((r) => r.json())
      .then((data) => Array.isArray(data) && setPosts(data))
      .catch(console.error);
  };

  const cargarComentariosDePost = (postId) => {
    fetch(`${API_BASE}/api/blog/posts/${postId}/comentarios`)
      .then((r) => r.json())
      .then((data) => {
        if (!Array.isArray(data)) return;
        setComentarios((prev) => ({ ...prev, [postId]: data }));
      })
      .catch(console.error);
  };

  useEffect(() => {
    cargarPosts();
  }, []);

  const handleImagenChange = (e) => {
    const file = e.target.files?.[0];
    setImagenFile(file || null);
    if (file) {
      setImagenPreview(URL.createObjectURL(file));
    } else {
      setImagenPreview("");
    }
  };

  const subirImagen = async () => {
    if (!imagenFile) return null;
    const formData = new FormData();
    formData.append("imagen", imagenFile);
    const res = await fetch(`${API_BASE}/api/blog/upload-image`, {
      method: "POST",
      body: formData,
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Error al subir imagen");
    return data.url;
  };

  const handleCrearPost = async (e) => {
    e.preventDefault();
    if (!titulo.trim() || !contenido.trim()) return;
    if (!usuario) return;

    setCargandoPost(true);
    try {
      let imagenUrl = "";
      if (imagenFile) {
        imagenUrl = await subirImagen();
      }

      const res = await fetch(`${API_BASE}/api/blog/posts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          usuarioId: usuario.id,
          titulo,
          contenido,
          imagenUrl,
          videoUrl,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        alert("Error al crear la publicación: " + data.error);
        return;
      }
      setTitulo("");
      setContenido("");
      setImagenFile(null);
      setImagenPreview("");
      setVideoUrl("");
      cargarPosts();
    } catch (err) {
      console.error(err);
      alert("Error al crear la publicación.");
    } finally {
      setCargandoPost(false);
    }
  };

  const handleCambiarNuevoComentario = (postId, texto) => {
    setNuevoComentario((prev) => ({ ...prev, [postId]: texto }));
  };

  const handleEnviarComentario = async (postId) => {
    if (!estaLogueado) return;
    const texto = (nuevoComentario[postId] || "").trim();
    if (!texto) return;

    try {
      const res = await fetch(
        `${API_BASE}/api/blog/posts/${postId}/comentarios`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            usuarioId: usuario.id,
            texto,
          }),
        }
      );
      const data = await res.json();
      if (!res.ok) {
        alert("Error al comentar: " + data.error);
        return;
      }
      setNuevoComentario((prev) => ({ ...prev, [postId]: "" }));
      cargarComentariosDePost(postId);
      cargarPosts();
    } catch (e) {
      console.error(e);
      alert("Error de conexión al comentar.");
    }
  };

  const handleCambiarRating = async (postId, nuevoRating) => {
    if (!estaLogueado) return;
    try {
      const res = await fetch(
        `${API_BASE}/api/blog/posts/${postId}/rating`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            usuarioId: usuario.id,
            rating: nuevoRating,
          }),
        }
      );
      const data = await res.json();
      if (!res.ok) {
        alert("Error al calificar: " + data.error);
        return;
      }
      setRatingUsuario((prev) => ({ ...prev, [postId]: nuevoRating }));
      cargarPosts();
    } catch (e) {
      console.error(e);
      alert("Error de conexión al calificar.");
    }
  };

  return (
    <section className="section">
      <div className="section-header">
        <h2>Blog de caminatas</h2>
        <p>
          Explora experiencias, consejos y rutas compartidas por la comunidad
          caminante.
        </p>
      </div>

      <div className="blog-grid">
        {posts.length === 0 && <p>Aún no hay publicaciones en el blog.</p>}

        {posts.map((post) => (
          <article key={post.id} className="blog-card">
            <header className="blog-card-header">
              <h3>{post.titulo}</h3>
              <div className="blog-card-meta">
                <span>Por {post.autorNombre}</span>
                <span>{formatDate(post.fecha)}</span>
              </div>
            </header>

            {post.imagenUrl && (
              <div className="blog-card-image">
                <img src={post.imagenUrl} alt={post.titulo} />
              </div>
            )}

            {post.videoUrl && (
              <div className="blog-card-video">
                <iframe
                  src={post.videoUrl}
                  title={post.titulo}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            )}

            <p className="blog-card-content">{post.contenido}</p>

            <footer className="blog-card-footer">
              <span>⭐ {Number(post.ratingPromedio).toFixed(1)} / 5</span>
              <span>{post.totalComentarios} comentarios</span>
            </footer>

            {estaLogueado && (
              <div
                style={{
                  marginTop: "0.8rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  flexWrap: "wrap",
                }}
              >
                <span>Tu calificación:</span>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => handleCambiarRating(post.id, star)}
                    style={{
                      border: "none",
                      background: "transparent",
                      cursor: "pointer",
                      fontSize: "1.2rem",
                      color:
                        (ratingUsuario[post.id] || 0) >= star ? "#f5a623" : "#ccc",
                    }}
                  >
                    ★
                  </button>
                ))}
              </div>
            )}

            <div
              style={{
                marginTop: "1rem",
                paddingTop: "0.8rem",
                borderTop: "1px solid #eee",
              }}
            >
              <button
                type="button"
                className="btn btn-secondary"
                style={{ marginBottom: "0.6rem" }}
                onClick={() => cargarComentariosDePost(post.id)}
              >
                Ver comentarios
              </button>

              <div className="blog-comments-list">
                {(comentarios[post.id] || []).map((c) => (
                  <div key={c.id} className="blog-comment">
                    <div className="blog-comment-header">
                      <strong>{c.autorNombre}</strong>
                      <span>{formatDate(c.fecha)}</span>
                    </div>
                    <p>{c.texto}</p>
                  </div>
                ))}
              </div>

              {estaLogueado ? (
                <div style={{ marginTop: "0.6rem" }}>
                  <textarea
                    rows={2}
                    style={{ width: "100%", resize: "vertical" }}
                    placeholder="Escribe un comentario..."
                    value={nuevoComentario[post.id] || ""}
                    onChange={(e) =>
                      handleCambiarNuevoComentario(post.id, e.target.value)
                    }
                  />
                  <button
                    className="btn btn-primary"
                    type="button"
                    style={{ marginTop: "0.4rem" }}
                    onClick={() => handleEnviarComentario(post.id)}
                  >
                    Comentar
                  </button>
                </div>
              ) : (
                <p style={{ marginTop: "0.4rem", fontSize: "0.9rem" }}>
                  Inicia sesión para comentar y calificar esta publicación.
                </p>
              )}
            </div>
          </article>
        ))}
      </div>

      {estaLogueado ? (
        <div
          className="section section-alt"
          style={{ marginTop: "2rem", borderTop: "1px solid #ddd" }}
        >
          <h3>Crear nueva publicación</h3>
          <p>
            Comparte tus experiencias, fotos o videos sobre senderismo y
            caminatas.
          </p>
          <form onSubmit={handleCrearPost} style={{ maxWidth: 600 }}>
            <div className="form-row">
              <label>Título</label>
              <input
                type="text"
                value={titulo}
                onChange={(e) => setTitulo(e.target.value)}
                required
              />
            </div>
            <div className="form-row">
              <label>Contenido</label>
              <textarea
                rows={4}
                value={contenido}
                onChange={(e) => setContenido(e.target.value)}
                required
              />
            </div>
            <div className="form-row">
              <label>Imagen (subir archivo, opcional)</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImagenChange}
              />
              {imagenPreview && (
                <div style={{ marginTop: "0.5rem" }}>
                  <img
                    src={imagenPreview}
                    alt="Previsualización"
                    style={{ maxWidth: "100%", maxHeight: 200 }}
                  />
                </div>
              )}
            </div>
            <div className="form-row">
              <label>URL de video (YouTube, opcional)</label>
              <input
                type="text"
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                placeholder="https://www.youtube.com/embed/..."
              />
            </div>
            <button
              className="btn btn-primary"
              type="submit"
              disabled={cargandoPost}
            >
              {cargandoPost ? "Publicando..." : "Publicar"}
            </button>
          </form>
        </div>
      ) : (
        <div
          className="section section-alt"
          style={{ marginTop: "2rem", borderTop: "1px solid #ddd" }}
        >
          <h3>¿Quieres publicar en el blog?</h3>
          <p>
            Inicia sesión o regístrate para compartir tus rutas, fotos y
            recomendaciones con la comunidad.
          </p>
        </div>
      )}
    </section>
  );
}

export default BlogSection;
