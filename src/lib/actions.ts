'use server';

import { FormXData, FormXIData, FormXIIData } from './validators';

const GOOGLE_SCRIPT_URL = process.env.GOOGLE_SCRIPT_URL;

export async function submitClassXRegistration(data: FormXData) {
  if (!GOOGLE_SCRIPT_URL) {
    throw new Error('Google Script URL not configured');
  }

  try {
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        sheetName: 'Class_X_Registrations', // Sheet will be created if it doesn't exist
        class: 'X',
        ...data,
        dob: data.dob.toISOString().split('T')[0], // Format date as YYYY-MM-DD
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to submit registration');
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Error submitting Class X registration:', error);
    throw new Error('Failed to submit registration');
  }
}

export async function submitClassXIRegistration(data: FormXIData) {
  if (!GOOGLE_SCRIPT_URL) {
    throw new Error('Google Script URL not configured');
  }

  try {
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        sheetName: 'Class_XI_Registrations', // Sheet will be created if it doesn't exist
        class: 'XI',
        ...data,
        dob: data.dob.toISOString().split('T')[0], // Format date as YYYY-MM-DD
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to submit registration');
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Error submitting Class XI registration:', error);
    throw new Error('Failed to submit registration');
  }
}

export async function submitClassXIIRegistration(data: FormXIIData) {
  if (!GOOGLE_SCRIPT_URL) {
    throw new Error('Google Script URL not configured');
  }

  try {
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        sheetName: 'Class_XII_Registrations', // Sheet will be created if it doesn't exist
        class: 'XII',
        ...data,
        dob: data.dob.toISOString().split('T')[0], // Format date as YYYY-MM-DD
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to submit registration');
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Error submitting Class XII registration:', error);
    throw new Error('Failed to submit registration');
  }
}