
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import LoadingState from "../components/LoadingState";
import { getFirebaseServices } from "../firebase";

const MiCuentaPerfil = ({ user, signOut }) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [addresses, setAddresses] = useState("");
  const [customerNumber, setCustomerNumber] = useState("");
  const [profileLoading, setProfileLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const loadProfile = async () => {
      setError("");

      try {
        const { db, firestoreSdk } = await getFirebaseServices();
        const customerRef = firestoreSdk.doc(db, "customers", user.uid);
        const snapshot = await firestoreSdk.getDoc(customerRef);

        if (!active) return;

        if (snapshot.exists()) {
          const data = snapshot.data();
          setName(data.name || "");
          setPhone(data.phone || "");
          setAddresses((data.addresses || []).join("\n"));
          setCustomerNumber(data.customerNumber || "");
        }
      } catch (err) {
        console.error("No se pudo cargar el perfil.", err);
        if (active) {
          setError("No se pudieron cargar tus datos.");
        }
      } finally {
        if (active) setProfileLoading(false);
      }
    };

    loadProfile();

    return () => {
      active = false;
    };
  }, [user.uid]);

  const handleSave = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");
    setSaving(true);

    try {
      const { db, firestoreSdk } = await getFirebaseServices();
      const customerRef = firestoreSdk.doc(db, "customers", user.uid);

      const addressList = addresses
        .split("\n")
        .map((address) => address.trim())
        .filter(Boolean);

      await firestoreSdk.updateDoc(customerRef, {
        name: name.trim(),
        phone: phone.trim(),
        addresses: addressList,
        updatedAt: firestoreSdk.serverTimestamp(),
      });

      setMessage("Tus datos se guardaron correctamente.");
    } catch (err) {
      console.error("No se pudieron guardar los datos.", err);
      setError("No se pudieron guardar tus datos. Intentá nuevamente.");
    } finally {
      setSaving(false);
    }
  };

  if (profileLoading) {
    return <LoadingState>Cargando tus datos...</LoadingState>;
  }

  return (
    <section className="account-page">
      <div className="account-card account-profile">
        <h1>Mi cuenta</h1>

        <div className="customer-number">
          <span>Número de cliente</span>
          <strong>{customerNumber || "Sin asignar"}</strong>
        </div>

        <p className="account-email">{user.email}</p>

        <form onSubmit={handleSave}>
          <label htmlFor="account-name">Nombre y apellido</label>
          <input
            id="account-name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />

          <label htmlFor="account-phone">Teléfono</label>
          <input
            id="account-phone"
            type="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder="Tu número de teléfono"
          />

          <label htmlFor="account-addresses">Direcciones de entrega</label>
          <textarea
            id="account-addresses"
            value={addresses}
            onChange={(event) => setAddresses(event.target.value)}
            placeholder="Escribí una dirección por línea"
            rows={4}
          />

          <small>Podés guardar hasta 10 direcciones.</small>

          <button type="submit" disabled={saving}>
            {saving ? "Guardando..." : "Guardar mis datos"}
          </button>
        </form>

        {error && <p role="alert" className="account-error">{error}</p>}
        {message && <p role="status" className="account-message">{message}</p>}

        <button
          type="button"
          className="account-switch"
          onClick={signOut}
        >
          Cerrar sesión
        </button>
      </div>
    </section>
  );
};

const MiCuenta = () => {
  const { user, loading, signIn, register, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");

    try {
      if (mode === "register") {
        await register(email.trim(), password);
        setMessage(
          "Tu cuenta fue creada. Revisá tu correo para verificarla. Ya se generó tu número de cliente.",
        );
        setMode("login");
        setPassword("");
        return;
      }

      await signIn(email.trim(), password);
      if (location.state?.from === "/carrito") {
        navigate("/carrito", {
          replace: true,
          state: { checkout: location.state.checkout === true },
        });
      }
      setMessage("Ingresaste correctamente.");
      setPassword("");
    } catch (err) {
      console.error("Error de autenticación.", err);
      setError(
        mode === "register"
          ? "No se pudo crear la cuenta. Revisá el email y la contraseña."
          : "No se pudo iniciar sesión. Revisá tus datos.",
      );
    }
  };

  if (loading) {
    return <LoadingState>Cargando cuenta...</LoadingState>;
  }

  if (!user) {
    return (
      <section className="account-page">
        <div className="account-card">
          <h1>{mode === "register" ? "Crear cuenta" : "Mi cuenta"}</h1>
          <p>
            {mode === "register"
              ? "Registrate para guardar tus datos y pedidos."
              : "Ingresá para consultar tus datos y próximos pedidos."}
          </p>

          <form onSubmit={handleSubmit}>
            <label htmlFor="account-email">Email</label>
            <input
              id="account-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              autoComplete="email"
            />

            <label htmlFor="account-password">Contraseña</label>
            <input
              id="account-password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              minLength={6}
              autoComplete={
                mode === "register" ? "new-password" : "current-password"
              }
            />

            <button type="submit" disabled={!email || !password}>
              {mode === "register" ? "Registrarme" : "Ingresar"}
            </button>
          </form>

          {error && <p role="alert" className="account-error">{error}</p>}
          {message && <p role="status" className="account-message">{message}</p>}

          <button
            type="button"
            className="account-switch"
            onClick={() => {
              setMode(mode === "register" ? "login" : "register");
              setError("");
              setMessage("");
            }}
          >
            {mode === "register"
              ? "Ya tengo cuenta, ingresar"
              : "Crear una cuenta nueva"}
          </button>
        </div>
      </section>
    );
  }

  return <MiCuentaPerfil key={user.uid} user={user} signOut={signOut} />;
};

export default MiCuenta;
