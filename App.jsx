import React, { useState } from 'react';

const ComponentSelector = ({ name, options, selectedOption, onSelect }) => {
  return (
    <div className="card h-100">
      <div className="card-header bg-primary text-white">
        <h5 className="mb-0">{name}</h5>
      </div>
      <div className="card-body">
        <div className="d-grid gap-2">
          {options.map((option, index) => (
            <button
              key={index}
              onClick={() => onSelect(option)}
              className={`btn ${selectedOption?.name === option.name ? 'btn-success' : 'btn-outline-secondary'}`}
            >
              <strong>{option.name}</strong> - {option.price.toLocaleString('hu-HU')} HUF
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export const App = () => {
  const [processor, setProcessor] = useState(null);
  const [memory, setMemory] = useState(null);
  const [motherboard, setMotherboard] = useState(null);
  const [psu, setPsu] = useState(null);
  const [ssd, setSsd] = useState(null);
  const [gpu, setGpu] = useState(null);

  const processors = [
    { name: 'Intel i5-13400F', price: 50000 },
    { name: 'Intel i7-13700K', price: 75000 },
    { name: 'AMD Ryzen 5 7600X', price: 55000 },
    { name: 'AMD Ryzen 7 7800X3D', price: 85000 },
  ];
 
  const memories = [
    { name: '8GB DDR4 RAM', price: 12000 },
    { name: '16GB DDR4 RAM', price: 25000 },
    { name: '32GB DDR5 RAM', price: 45000 },
  ];

  const motherboards = [
    { name: 'ASUS Prime B760M-A', price: 35000 },
    { name: 'MSI MAG B650 TOMAHAWK', price: 42000 },
    { name: 'Gigabyte Z790 AORUS ELITE', price: 55000 },
    { name: 'ASRock X670E Steel Legend', price: 62000 },
  ];

  const psus = [
    { name: 'Cooler Master 550W Bronze', price: 18000 },
    { name: 'Seasonic 650W Gold', price: 28000 },
    { name: 'Corsair RM850x 850W Gold', price: 42000 },
    { name: 'be quiet! 1000W Platinum', price: 58000 },
  ];

  const ssds = [
    { name: 'Kingston A400 240GB', price: 8000 },
    { name: 'Samsung 970 EVO 500GB', price: 18000 },
    { name: 'WD Black SN850X 1TB', price: 32000 },
    { name: 'Samsung 990 PRO 2TB', price: 58000 },
    { name: 'Crucial P5 Plus 4TB', price: 95000 },
  ];

  const gpus = [
    { name: 'NVIDIA GTX 1660 Super', price: 85000 },
    { name: 'AMD RX 6600', price: 95000 },
    { name: 'NVIDIA RTX 4060 Ti', price: 155000 },
    { name: 'AMD RX 7800 XT', price: 185000 },
    { name: 'NVIDIA RTX 4080 Super', price: 385000 },
  ];

  const totalPrice = 
    (processor?.price || 0) + 
    (memory?.price || 0) + 
    (motherboard?.price || 0) + 
    (psu?.price || 0) + 
    (ssd?.price || 0) + 
    (gpu?.price || 0);

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Számítógép összeszerelő app</h2>
      <div className="row">
        <div className="col-md-6 mb-3">
          <ComponentSelector
            name="Processzor"
            options={processors}
            selectedOption={processor}
            onSelect={setProcessor}
          />
        </div>
        <div className="col-md-6 mb-3">
          <ComponentSelector
            name="Memória"
            options={memories}
            selectedOption={memory}
            onSelect={setMemory}
          />
        </div>
        <div className="col-md-6 mb-3">
          <ComponentSelector
            name="Alaplap"
            options={motherboards}
            selectedOption={motherboard}
            onSelect={setMotherboard}
          />
        </div>
        <div className="col-md-6 mb-3">
          <ComponentSelector
            name="Tápegység"
            options={psus}
            selectedOption={psu}
            onSelect={setPsu}
          />
        </div>
        <div className="col-md-6 mb-3">
          <ComponentSelector
            name="SSD"
            options={ssds}
            selectedOption={ssd}
            onSelect={setSsd}
          />
        </div>
        <div className="col-md-6 mb-3">
          <ComponentSelector
            name="Videókártya (GPU)"
            options={gpus}
            selectedOption={gpu}
            onSelect={setGpu}
          />
        </div>
      </div>
      <div className="alert alert-success mt-4 text-center">
        <h3>Teljes ár: {totalPrice.toLocaleString('hu-HU')} HUF</h3>
      </div>
    </div>
  );
};

export default App;

