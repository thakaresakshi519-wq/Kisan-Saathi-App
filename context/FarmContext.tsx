import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';

export interface Crop {
    id: string;
    name: string;
    type: string;
    status: string;
}

interface FarmData {
    soilHealth: number; // 0-100
    waterUsage: 'Low' | 'Medium' | 'High';
    crops: Crop[];
    activeSeason: string;
}

interface FarmContextType {
    farmData: FarmData;
    updateSoilHealth: (score: number) => void;
    updateWaterUsage: (level: 'Low' | 'Medium' | 'High') => void;
    addCrop: (crop: Crop) => void;
}

const defaultFarmData: FarmData = {
    soilHealth: 45, // Defaults to low to trigger recommendations
    waterUsage: 'High',
    crops: [
        { id: '1', name: 'Rice', type: 'Grain', status: 'Healthy' }
    ],
    activeSeason: 'Summer'
};

const FarmContext = createContext<FarmContextType | undefined>(undefined);

export const FarmProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [farmData, setFarmData] = useState<FarmData>(defaultFarmData);

    useEffect(() => {
        loadFarmData();
    }, []);

    const loadFarmData = async () => {
        try {
            const savedData = await AsyncStorage.getItem('farmData');
            if (savedData) setFarmData(JSON.parse(savedData));
        } catch (e) {
            console.error('Failed to load farm data', e);
        }
    };

    const saveData = async (newData: FarmData) => {
        try {
            await AsyncStorage.setItem('farmData', JSON.stringify(newData));
        } catch (e) {
            console.error('Failed to save farm data', e);
        }
    };

    const updateSoilHealth = (score: number) => {
        const newData = { ...farmData, soilHealth: score };
        setFarmData(newData);
        saveData(newData);
    };

    const updateWaterUsage = (level: 'Low' | 'Medium' | 'High') => {
        const newData = { ...farmData, waterUsage: level };
        setFarmData(newData);
        saveData(newData);
    };

    const addCrop = (crop: Crop) => {
        const newData = { ...farmData, crops: [...farmData.crops, crop] };
        setFarmData(newData);
        saveData(newData);
    };

    return (
        <FarmContext.Provider value={{ farmData, updateSoilHealth, updateWaterUsage, addCrop }}>
            {children}
        </FarmContext.Provider>
    );
};

export const useFarm = () => {
    const context = useContext(FarmContext);
    if (!context) throw new Error('useFarm must be used within FarmProvider');
    return context;
};
