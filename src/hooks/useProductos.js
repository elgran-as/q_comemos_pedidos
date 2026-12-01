
import { useEffect, useState } from "react";
import { firebaseConfigured, getFirebaseServices } from "../firebase";

const useProductos = () => {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const cargarProductosLocales = async () => {
      try {
        const respuesta = await fetch(
          `${import.meta.env.BASE_URL}productos.json`,
          { signal: controller.signal }
        );

        if (!respuesta.ok) {
          throw new Error(`Error ${respuesta.status} al cargar productos.`);
        }

        const datos = await respuesta.json();

        if (!Array.isArray(datos)) {
          throw new Error("El catálogo local no tiene el formato esperado.");
        }

        if (!controller.signal.aborted) {
          setProductos(datos);
          setError("");
        }
      } catch (errorCarga) {
        if (errorCarga.name === "AbortError") return;

        console.error("Error al cargar el catálogo local:", errorCarga);
        setError("No pudimos cargar el menú. Probá recargar la página.");
      } finally {
        if (!controller.signal.aborted) {
          setCargando(false);
        }
      }
    };

    if (firebaseConfigured) {
      let unsubscribe;

      getFirebaseServices()
        .then(({ db, firestoreSdk }) => {
          if (controller.signal.aborted) return;

          unsubscribe = firestoreSdk.onSnapshot(
            firestoreSdk.collection(db, "products"),
            async (snapshot) => {
              if (snapshot.empty) {
                await cargarProductosLocales();
                return;
              }

              const items = snapshot.docs.map((doc) => ({
                ...doc.data(),
                id: doc.id,
              }));

              items.sort((a, b) => {
                const diferencia = Number(a.id) - Number(b.id);

                return Number.isFinite(diferencia) && diferencia !== 0
                  ? diferencia
                  : String(a.nombre || "").localeCompare(
                      String(b.nombre || ""),
                      "es"
                    );
              });

              if (!controller.signal.aborted) {
                setProductos(items);
                setError("");
                setCargando(false);
              }
            },
            (errorCarga) => {
              console.error("Error de Firestore:", errorCarga);
              cargarProductosLocales();
            }
          );
        })
        .catch((errorCarga) => {
          console.error("Error al conectar con Firebase:", errorCarga);
          cargarProductosLocales();
        });

      return () => {
        controller.abort();
        unsubscribe?.();
      };
    }

    cargarProductosLocales();

    return () => controller.abort();
  }, []);

  return { productos, cargando, error };
};

export default useProductos;
