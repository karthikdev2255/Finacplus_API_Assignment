const { test, expect } = require('@playwright/test');

const baseURL = 'https://reqres.in/api';
const API_KEY = 'reqres-free-v1';

  test('Finacplus API Assignment G Karthik', async ({ request }) => {
    let targetUserId;
    const iUserData = {
      name: 'Karthik G',
      job: 'Test Automation Lead'
    };
    const fUserData = {
      name: 'Karthik G Updated',
      job: 'Senior Test Automation Lead'
    };

    const createResponse = await request.post(`${baseURL}/users`, {
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': API_KEY,
      },
      data: iUserData
    });

    expect(createResponse.status()).toBe(201);
    const createBody = await createResponse.json();
    
    targetUserId = 2;

    expect(createBody.id).toBeDefined();
    expect(createBody.name).toBe(iUserData.name);
    expect(createBody.job).toBe(iUserData.job);

    const getResponse = await request.get(`${baseURL}/users/${targetUserId}`, {
        headers: {
            'x-api-key': API_KEY,
        }
    });
    
    expect(getResponse.status()).toBe(200);

    const getBody = await getResponse.json();

    expect(getBody).toHaveProperty('data');
    expect(getBody.data).toHaveProperty('id');
    expect(getBody.data.id).toBe(targetUserId); 

    const updateResponse = await request.put(`${baseURL}/users/${targetUserId}`, {
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': API_KEY,
      },
      data: fUserData
    });

    expect(updateResponse.status()).toBe(200);
    const updateBody = await updateResponse.json();


    expect(updateBody.name).toBe(fUserData.name);
    expect(updateBody.job).toBe(fUserData.job);
    expect(updateBody).toHaveProperty('updatedAt');
  });
