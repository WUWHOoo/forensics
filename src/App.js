import React, { useState, useEffect, useRef } from 'react';
import Confetti from 'react-confetti';

const ForensicPowderFlashcards = () => {
  const powders = [
    {
      name: "Sodium Acetate",
      symbol: "NaC₂H₃O₂",
      uses: "De-icer, heating packs, photography",
      properties: {
        water: "Very Soluble (Exothermic)",
        pH: [8, 9.5],
        conductivity: ">2000 μs",
        hotWater: "Very Soluble",
        hcl: "No Reaction",
        naoh: "Does not dissolve",
        iodine: "No Reaction",
        benedicts: "No Reaction",
        flameTest: "Yellow",
        observations: "Very fine white powder"
      }
    },
    {
      name: "Sodium Chloride ",
      symbol: "NaCl",
      uses: "Food, ice melt, water softener",
      properties: {
        water: "Soluble (Endothermic)",
        pH: "6",
        conductivity: ">2000 μs",
        hotWater: "Soluble",
        hcl: "No Reaction",
        naoh: "Dissolves slowly",
        iodine: "No Reaction",
        benedicts: "No Reaction",
        flameTest: "Yellow",
        observations: "White regular crystal"
      }
    },
    {
      name: "Sodium Bicarbonate (Baking Soda)",
      symbol: "NaHCO₃",
      uses: "Food, pest control, acid indigestion, food preservative",
      properties: {
        water: "Soluble (Exothermic)",
        pH: [8, 10],
        conductivity: ">2000 μs",
        hotWater: "Very Soluble",
        hcl: "Fizz",
        naoh: "Dissolves",
        iodine: "Reacts to form bubbles in heat",
        benedicts: "No Reaction",
        flameTest: "Yellow",
        observations: "Very fine white powder"
      }
    },
    {
      name: "Sodium Carbonate",
      symbol: "Na₂CO₃",
      uses: "making glass, soaps, paper",
      properties: {
        water: "Slowly, Clumps",
        pH: [10, 11],
        conductivity: ">2000 μs",
        hotWater: "Soluble",
        hcl: "Fizz",
        naoh: "Insoluble",
        iodine: "No Reaction",
        benedicts: "No Reaction",
        flameTest: "Yellow",
        observations: "White powder"
      }
    },
    {
      name: "Lithium Chloride",
      symbol: "LiCl",
      uses: "Bipolar disorder treatment, desiccant",
      properties: {
        water: "Very Soluble (Exothermic)",
        pH: [6, 7],
        conductivity: ">2000 μs",
        hotWater: "Very Soluble",
        hcl: "No Reaction",
        naoh: "Dissolves slowly",
        iodine: "No Reaction",
        benedicts: "No Reaction",
        flameTest: "Red",
        observations: "Large Crystals"
      }
    },
    {
      name: "Potassium Chloride",
      symbol: "KCl",
      uses: "salt substitute, CO2 laser production, fertilizer",
      properties: {
        water: "Very Soluble (Endothermic)",
        pH: [6, 7],
        conductivity: ">2000 μs",
        hotWater: "Very Soluble",
        hcl: "No Reaction",
        naoh: "Dissolves slowly",
        iodine: "No Reaction",
        benedicts: "Turns green with heat",
        flameTest: "Purple",
        observations: "Pinkish crystal"
      }
    },
    {
      name: "Calcium Sulfate (Gypsum/Plaster of Paris)",
      symbol: "CaSO₄",
      uses: "manufacture cement, sulfuric acid",
      properties: {
        water: "Not Soluble (Exothermic)",
        pH: [6, 8],
        conductivity: ">2000 μs",
        hotWater: "Not Soluble",
        hcl: "No Reaction",
        naoh: "Insoluble",
        iodine: "No Reaction",
        benedicts: "No Reaction",
        flameTest: "Does not Burn",
        observations: "Lumpy powder"
      }
    },
    {
      name: "Calcium Nitrate",
      symbol: "Ca(NO₃)₂",
      uses: "fertilizer, ice melt, glass manufacture, meat preserve",
      properties: {
        water: "Very Soluble (Exothermic)",
        pH: "7",
        conductivity: ">2000 μs",
        hotWater: "Very Soluble",
        hcl: "No Reaction",
        naoh: "Does not dissolve",
        iodine: "No Reaction",
        benedicts: "No Reaction",
        flameTest: "Red-orange sparks like fireworks",
        observations: "Huge clear crystals"
      }
    },
    {
      name: "Calcium Carbonate (Marble/Limestone)",
      symbol: "CaCO₃",
      uses: "diet supplement, building industry",
      properties: {
        water: "Not Soluble",
        pH: [7, 9],
        conductivity: "123 μs",
        hotWater: "Not Soluble",
        hcl: "Fizz",
        naoh: "Does not dissolve",
        iodine: "No Reaction",
        benedicts: "No Reaction",
        flameTest: "Glows bright, but does not burn",
        observations: "Lumpy powder, sticks to everything"
      }
    },
    {
      name: "Cornstarch",
      symbol: "—",
      uses: "Food",
      properties: {
        water: "Not Soluble",
        pH: [6, 7],
        conductivity: "42 μs",
        hotWater: "Soluble",
        hcl: "No Reaction",
        naoh: "Clumps",
        iodine: "Blue Black",
        benedicts: "Red brown on heating",
        flameTest: "Burns w/yellow flame",
        observations: "Lumpy powder"
      }
    },
    {
      name: "Glucose",
      symbol: "C₆H₁₂O₆",
      uses: "Food",
      properties: {
        water: "Soluble, Clumps",
        pH: [6, 7],
        conductivity: "17 μs",
        hotWater: "Very Soluble",
        hcl: "No Reaction",
        naoh: "Dissolves",
        iodine: "No Reaction",
        benedicts: "No Reaction",
        flameTest: "Melts, burns with yellow flame",
        observations: "Irregular white crystal"
      }
    },
    {
      name: "Sucrose",
      symbol: "C₁₂H₂₂O₁₁",
      uses: "Food",
      properties: {
        water: "Very Soluble (Exothermic)",
        pH: [6, 7],
        conductivity: "83 μs",
        hotWater: "Very Soluble",
        hcl: "No Reaction",
        naoh: "Dissolves",
        iodine: "Red brown on heating",
        benedicts: "No Reaction",
        flameTest: "Melts, burns with yellow flame",
        observations: "Irregular yellowish crystal"
      }
    },
    {
      name: "Magnesium Sulfate (Epsom Salts)",
      symbol: "MgSO₄",
      uses: "Treating sprains",
      properties: {
        water: "Very Soluble (Exothermic)",
        pH: [6, 7],
        conductivity: ">2000 μs",
        hotWater: "Very Soluble",
        hcl: "No Reaction",
        naoh: "Does not dissolve",
        iodine: "No Reaction",
        benedicts: "No Reaction",
        flameTest: "Boils off water of hydration, but does not burn",
        observations: "Cylindrical crystals"
      }
    },
    {
      name: "Boric Acid",
      symbol: "H₃BO₄",
      uses: "Eye wash",
      properties: {
        water: "Floats, Soluble",
        pH: [4, 6],
        conductivity: "50 μs",
        hotWater: "Very Soluble",
        hcl: "No Reaction",
        naoh: "Dissolves",
        iodine: "Bubbles on heating",
        benedicts: "No Reaction",
        flameTest: "Green flame",
        observations: "Can be either powder or crystal"
      }
    },
    {
      name: "Ammonium Chloride",
      symbol: "NH₄Cl",
      uses: "making dry cell batteries, medical treatments, textile printing",
      properties: {
        water: "Very Soluble (Exothermic)",
        pH: [5, 6],
        conductivity: ">2000 μs",
        hotWater: "Very Soluble",
        hcl: "No Reaction",
        naoh: "Smell ammonia",
        iodine: "Turns dark blue immediately, Polymerizes",
        benedicts: "No Reaction",
        flameTest: "Yellow",
        observations: "Irregular clearish crystal"
      }
    }
  ];

  const [showAnswer, setShowAnswer] = useState(false);
  const [testData, setTestData] = useState(generateTestData());
  const [showTable, setShowTable] = useState(true);
  const [timeLeft, setTimeLeft] = useState(10);
  const [showConfetti, setShowConfetti] = useState(false);
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 0,
    height: typeof window !== 'undefined' ? window.innerHeight : 0,
  });
  const confettiRef = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  function generateTestData() {
    const powder = powders[Math.floor(Math.random() * powders.length)];
    const allTests = Object.keys(powder.properties);
    

    const availableTests = allTests.filter(test => test !== 'flameTest');
    

    const numTests = Math.floor(Math.random() * 4) + 3; // 3-6 tests
    const selectedTests = ['flameTest']; // Always start with flame test
    
    for (let i = 0; i < numTests && availableTests.length > 0; i++) {
      const idx = Math.floor(Math.random() * availableTests.length);
      selectedTests.push(availableTests[idx]);
      availableTests.splice(idx, 1);
    }
    
    const data = {};
    selectedTests.forEach(test => {
      let value = powder.properties[test];
      

      if (test === 'pH' && Array.isArray(value)) {
        const [min, max] = value;
        value = (Math.random() * (max - min) + min).toFixed(1);
      }
      
      data[test] = value;
    });
    
    return {
      powder: powder.name,
      symbol: powder.symbol,
      tests: data
    };
  }

  const handleNext = () => {
    setShowAnswer(false);
    setShowTable(true);
    setShowConfetti(false);
    setTimeLeft(10);
    setTestData(generateTestData());
  };



  useEffect(() => {
    if (timeLeft > 0 && showTable) {
      const timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && showTable) {
      setShowTable(false);
      setShowConfetti(true);
      
      // Hide confetti after 5 seconds
      const timer = setTimeout(() => {
        setShowConfetti(false);
      }, 5000);
      
      return () => clearTimeout(timer);
    }
  }, [timeLeft, showTable]);

  const formatTestName = (key) => {
    const names = {
      water: "Water Solubility",
      pH: "pH",
      conductivity: "Conductivity",
      hotWater: "Hot Water",
      hcl: "HCl Reaction",
      naoh: "NaOH Reaction",
      iodine: "I₂ Test",
      benedicts: "Benedict's Test",
      flameTest: "Flame Test",
      observations: "Physical Observations"
    };
    return names[key] || key;
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 relative">
      {showConfetti && (
        <div className="fixed inset-0 z-50 pointer-events-none">
          <Confetti
            width={windowSize.width}
            height={windowSize.height}
            recycle={false}
            numberOfPieces={500}
            gravity={0.2}
          />
        </div>
      )}
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-1">
            Forensic Powder Identification
          </h1>
        </div>

        <div className="bg-white rounded-lg shadow p-6 mb-4">
          {showTable ? (
            <div className="mb-6">
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-xl font-semibold text-gray-800">
                  Test Results
                </h2>
                <div className="text-xl font-semibold text-blue-600">
                  {timeLeft}s
                </div>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 px-3 py-2 text-left font-semibold text-gray-700">
                        Test
                      </th>
                      <th className="border border-gray-300 px-3 py-2 text-left font-semibold text-gray-700">
                        Observation
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(testData.tests).map(([test, result], idx) => (
                      <tr key={idx}>
                        <td className="border border-gray-300 px-3 py-2 text-gray-700">
                          {formatTestName(test)}
                        </td>
                        <td className="border border-gray-300 px-3 py-2 text-gray-800">
                          {result}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="mb-6 text-center py-4">
              <div className="text-gray-500 text-lg mb-4">
                Time's up! What powder was it?
              </div>
              <div className="w-full max-w-2xl mx-auto h-64 overflow-hidden rounded-lg shadow-md">
                <img 
                  src="/images/happy.jpg" 
                  alt="Happy face" 
                  className="w-full h-full object-fill"
                />
              </div>
            </div>
          )}

          <div className="text-center mb-4">
            <button
              onClick={() => setShowAnswer(!showAnswer)}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-5 rounded transition-colors"
            >
              {showAnswer ? "Hide Answer" : "Show Answer"}
            </button>
          </div>

          {showAnswer && (
            <div className="bg-green-100 border border-green-300 rounded p-4 text-center">
              <div className="text-2xl font-bold text-green-800 mb-1">
                {testData.powder}
              </div>
              {testData.symbol !== "—" && (
                <div className="text-lg text-green-700">
                  {testData.symbol}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="text-center">
          <button
            onClick={handleNext}
            className="bg-gray-800 hover:bg-gray-900 text-white font-medium py-2 px-6 rounded transition-colors"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default ForensicPowderFlashcards;