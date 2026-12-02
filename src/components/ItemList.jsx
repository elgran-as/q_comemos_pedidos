import Item from "./Item";
import { Col, Row } from "react-bootstrap";

const ItemList = ({ productos }) => {
  if (productos.length === 0) {
    return (
      <div className="empty-results">
        <span aria-hidden="true">🍽️</span>
        <h2>No encontramos platos</h2>
        <p>Probá con otra búsqueda o elegí una categoría diferente.</p>
      </div>
    );
  }

  return (
    <Row xs={1} sm={2} lg={3} className="g-3 products-grid">
      {productos.map((producto) => (
        <Col key={producto.id}>
          <Item producto={producto} />
        </Col>
      ))}
    </Row>
  );
};

export default ItemList;
