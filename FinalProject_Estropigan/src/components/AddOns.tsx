import React, { useEffect, useState } from 'react';
import '../styles/AddOns.css';

interface AddOnItem {
  id: number;
  name: string;
  price: number;
  image: string;
}

interface ItemDetail {
  name: string;
  unitCost: number;
  quantity: number;
  totalCost: number;
}

interface AddOnsProps {
  onSelectionChange: (items: ItemDetail[]) => void;
}

const addOns: AddOnItem[] = [
  { id: 1, name: 'Projectors', price: 350, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbgNIC3f_Csopzt_QtAstc1idx_PdRbPVEdg&s' },
  { id: 3, name: 'Microphones', price: 50, image: 'data:image/jpeg;base64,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' },
  { id: 4, name: 'Whiteboards', price: 95, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhb9pX5FCsXlfj2kz197__bNPPnwX_ExI87w&s' },
  { id: 6, name: 'Signage', price: 100, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-3vM9seZTyiNrISi-9oPJ4_uj5nUgXvdOxw&s' },
];

const AddOns: React.FC<AddOnsProps> = ({ onSelectionChange }) => {
  const [quantities, setQuantities] = useState<number[]>(Array(addOns.length).fill(0));

  const increment = (index: number) => {
    const newQuantities = [...quantities];
    newQuantities[index]++;
    setQuantities(newQuantities);
  };

  const decrement = (index: number) => {
    const newQuantities = [...quantities];
    if (newQuantities[index] > 0) newQuantities[index]--;
    setQuantities(newQuantities);
  };

  const totalCost = quantities.reduce((total, qty, i) => total + qty * addOns[i].price, 0);

  useEffect(() => {
    const selectedItems: ItemDetail[] = addOns
      .map((item, i) => ({
        name: item.name,
        unitCost: item.price,
        quantity: quantities[i],
        totalCost: quantities[i] * item.price,
      }))
      .filter(item => item.quantity > 0);

    onSelectionChange(selectedItems);
  }, [quantities, onSelectionChange]);

  return (
    <div className="addons-container">
      <h2 className="section-title">Add-ons Selection</h2>
      <div className="addons-grid">
        {addOns.map((item, index) => (
          <div key={item.id} className="addon-card">
            <img
              src={item.image}
              alt={item.name}
              className="addon-image"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://via.placeholder.com/150';
              }}
            />
            <h3>{item.name}</h3>
            <p>${item.price}</p>
            <div className="quantity-controls">
              <button onClick={() => decrement(index)}>-</button>
              <span>{quantities[index]}</span>
              <button onClick={() => increment(index)}>+</button>
            </div>
          </div>
        ))}
      </div>
      <div className="total-cost">Total Cost: ${totalCost}</div>
    </div>
  );
};

export default AddOns;
