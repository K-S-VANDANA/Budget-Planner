export async function generateTrip(preferences) {
  try {
    const payload = {
      ...preferences,
      from: preferences.from || preferences.startingPoint,
      to: preferences.to || preferences.destination
    };

    const res = await fetch('/api/travel/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    
    if (!res.ok) {
      const error = await res.json().catch(() => ({}));
      throw new Error(error.error || 'Trip generation failed');
    }
    
    return await res.json();
  } catch (error) {
    console.error('Failed to generate trip:', error);
    throw error;
  }
}

export async function getHeritage(destination) {
  try {
    const url = destination ? `/api/travel/heritage?destination=${destination}` : '/api/travel/heritage';
    const res = await fetch(url);
    if (!res.ok) throw new Error('API failed');
    return await res.json();
  } catch {
    return [];
  }
}
