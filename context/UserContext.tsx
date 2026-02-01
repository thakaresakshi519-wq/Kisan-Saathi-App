import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';

interface UserProfile {
    name: string;
    location: string;
    farmSize: string;
    experience: string;
}

interface UserContextType {
    profile: UserProfile;
    sustainabilityScore: number;
    updateProfile: (newProfile: UserProfile) => Promise<void>;
    addSustainabilityScore: (points: number) => void;
    isLoading: boolean;
}

const defaultProfile: UserProfile = {
    name: 'John Doe',
    location: 'California, USA',
    farmSize: '12.5 Acres',
    experience: '10 Years',
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [profile, setProfile] = useState<UserProfile>(defaultProfile);
    const [sustainabilityScore, setSustainabilityScore] = useState(750);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const savedProfile = await AsyncStorage.getItem('userProfile');
            const savedScore = await AsyncStorage.getItem('sustainabilityScore');

            if (savedProfile) setProfile(JSON.parse(savedProfile));
            if (savedScore) setSustainabilityScore(parseInt(savedScore));
        } catch (e) {
            console.error('Failed to load user data', e);
        } finally {
            setIsLoading(false);
        }
    };

    const updateProfile = async (newProfile: UserProfile) => {
        setProfile(newProfile);
        await AsyncStorage.setItem('userProfile', JSON.stringify(newProfile));
    };

    const addSustainabilityScore = (points: number) => {
        setSustainabilityScore(prev => {
            const newScore = prev + points;
            AsyncStorage.setItem('sustainabilityScore', newScore.toString());
            return newScore;
        });
    };

    return (
        <UserContext.Provider value={{ profile, sustainabilityScore, updateProfile, addSustainabilityScore, isLoading }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => {
    const context = useContext(UserContext);
    if (!context) throw new Error('useUser must be used within UserProvider');
    return context;
};
