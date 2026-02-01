export interface GovtPlaylist {
    id: string;
    title: string;
    description: string;
    sourceName: 'ICAR' | 'FAO' | 'Krishi Jagran' | 'Digital Green' | 'Ministry of Agriculture';
    playlistId: string;
    category: 'Soil' | 'Water' | 'Organic' | 'Crops';
    thumbnail: string;
    verified: boolean;
}

export const GOVT_PLAYLISTS: GovtPlaylist[] = [
    {
        id: 'gp1',
        title: 'Soil Health & Fertility Management',
        description: 'Official ICAR guides on soil testing, nutrient management, and improving soil health for better yields.',
        sourceName: 'ICAR',
        playlistId: 'PL5uB0vJ-p_9XyF0H8k_H-i-J7_H-o8c4M', // Mock ID but structured like YouTube
        category: 'Soil',
        thumbnail: 'https://img.youtube.com/vi/7XasXAtvshI/hqdefault.jpg',
        verified: true
    },
    {
        id: 'gp2',
        title: 'Sustainable Water Management',
        description: 'FAO global standards for drip irrigation, rainwater harvesting, and efficient water usage in agriculture.',
        sourceName: 'FAO',
        playlistId: 'PLzp5NgJ2-dK4_G-H8v_I-k-J7_O-p9d5N',
        category: 'Water',
        thumbnail: 'https://img.youtube.com/vi/mCUEqerDR68/hqdefault.jpg',
        verified: true
    },
    {
        id: 'gp3',
        title: 'Organic Farming Certification & Methods',
        description: 'Ministry of Agriculture guidelines on transitioning to certified organic farming and natural pest control.',
        sourceName: 'Ministry of Agriculture',
        playlistId: 'PL77GqYvS7N2_h-I9k_L-m-N8_P-q0r6Q',
        category: 'Organic',
        thumbnail: 'https://img.youtube.com/vi/jP9C0Id8800/hqdefault.jpg',
        verified: true
    },
    {
        id: 'gp4',
        title: 'Advanced Crop Protection Techniques',
        description: 'Digital Green community-led videos on identifying and managing crop diseases using safe methods.',
        sourceName: 'Digital Green',
        playlistId: 'PL_u-S6k9dC8_f-H8k_I-j-K9_L-m9n0P',
        category: 'Crops',
        thumbnail: 'https://img.youtube.com/vi/f1S7_mS_lAc/hqdefault.jpg',
        verified: true
    }
];
