import { useState } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { MaterialForm } from './components/MaterialForm';
import { MaterialList } from './components/MaterialList';
import { CalculadoraPreco } from './components/CalculadoraPreco';
import { Historico } from './components/Historico';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Material, Calculo } from './types';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [materiais, setMateriais] = useLocalStorage<Material[]>('materiais', []);
  const [calculos, setCalculos] = useLocalStorage<Calculo[]>('calculos', []);

  const handleAddMaterial = (materialData: Omit<Material, 'id' | 'createdAt'>) => {
    const newMaterial: Material = {
      ...materialData,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setMateriais(prev => [...prev, newMaterial]);
  };

  const handleAddMultipleMaterials = (materialsData: Omit<Material, 'id' | 'createdAt'>[]) => {
    const chave = (m: { codigoInterno?: string; fornecedor?: string }) =>
      `${(m.codigoInterno ?? '').trim().toLowerCase()}|${(m.fornecedor ?? '').trim().toLowerCase()}`;

    const lista = [...materiais];
    let novos = 0;
    let atualizados = 0;

    materialsData.forEach(materialData => {
      const temCodigo = (materialData.codigoInterno ?? '').trim() !== '';
      const indice = temCodigo
        ? lista.findIndex(m => chave(m) === chave(materialData))
        : -1;

      if (indice >= 0) {
        lista[indice] = {
          ...lista[indice],
          custoPorKg: materialData.custoPorKg,
          unidade: materialData.unidade,
          updatedAt: new Date(),
        };
        atualizados++;
      } else {
        lista.push({
          ...materialData,
          id: Math.random().toString(36).substr(2, 9),
          createdAt: new Date(),
          updatedAt: new Date(),
        });
        novos++;
      }
    });

    setMateriais(() => lista);
    window.alert(`Importação concluída: ${novos} novo(s) e ${atualizados} atualizado(s).`);
  };

  const handleEditMaterial = (
    id: string,
    dados: Partial<Omit<Material, 'id' | 'createdAt'>>
  ) => {
    setMateriais(prev =>
      prev.map(material =>
        material.id === id ? { ...material, ...dados, updatedAt: new Date() } : material
      )
    );
  };

  const handleDeleteMaterial = (id: string) => {
    setMateriais(prev => prev.filter(material => material.id !== id));
  };

  const handleAddCalculo = (calculoData: Omit<Calculo, 'id' | 'createdAt'>) => {
    const newCalculo: Calculo = {
      ...calculoData,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date(),
    };
    setCalculos(prev => [...prev, newCalculo]);
  };

  const handleDeleteCalculo = (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir este cálculo?')) {
      setCalculos(prev => prev.filter(calculo => calculo.id !== id));
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'materiais':
        return (
          <div className="space-y-8">
            <MaterialForm
              onAddMaterial={handleAddMaterial}
              onAddMultipleMaterials={handleAddMultipleMaterials}
            />
            <MaterialList
              materiais={materiais}
              onDeleteMaterial={handleDeleteMaterial}
              onEditMaterial={handleEditMaterial}
            />
          </div>
        );
      case 'calculo':
        return <CalculadoraPreco materiais={materiais} onAddCalculo={handleAddCalculo} />;
      case 'historico':
        return <Historico calculos={calculos} onDeleteCalculo={handleDeleteCalculo} />;
      case 'dashboard':
      default:
        return <Dashboard materiais={materiais} calculos={calculos} onDeleteCalculo={handleDeleteCalculo} />;
    }
  };

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </Layout>
  );
}

export default App;