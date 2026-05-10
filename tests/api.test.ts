// Simple integration tests for EGSOM API
// Run this script against a running local dev server: npx tsx tests/api.test.ts

const API_URL = 'http://localhost:3000/api';

async function runTests() {
  let passed = 0;
  let failed = 0;
  let sessionCookie = '';
  let testCourseId = '';

  const assert = (condition: boolean, testName: string) => {
    if (condition) {
      console.log(`✅ PASS: ${testName}`);
      passed++;
    } else {
      console.error(`❌ FAIL: ${testName}`);
      failed++;
    }
  };

  console.log('Starting API Integration Tests...\n');

  try {
    // 1. Test Login
    console.log('Testing Authentication...');
    const loginRes = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin@egsom.org', password: 'admin123' }),
    });
    
    assert(loginRes.ok, 'Login with correct credentials');
    
    const setCookieHeader = loginRes.headers.get('set-cookie');
    if (setCookieHeader) {
      sessionCookie = setCookieHeader.split(';')[0];
    }
    assert(!!sessionCookie, 'JWT Token cookie received');

    // 2. Test Get User (Me)
    const meRes = await fetch(`${API_URL}/auth/me`, {
      headers: { 'Cookie': sessionCookie },
    });
    const meData = await meRes.json();
    assert(meRes.ok && meData.user.email === 'admin@egsom.org', 'Fetch current authenticated user');

    // 3. Test Create Course
    console.log('\nTesting Courses API...');
    const newCourse = {
      title: 'Test Osteopathy Course',
      description: 'This is a test course created by the automated test suite.',
      instructor: 'Dr. Test Provider',
      duration: '3 Days',
      startDate: '2026-10-01T00:00:00Z',
    };

    const createRes = await fetch(`${API_URL}/courses`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Cookie': sessionCookie 
      },
      body: JSON.stringify(newCourse),
    });
    const createData = await createRes.json();
    
    assert(createRes.status === 201, 'Create new course');
    if (createData.id) {
      testCourseId = createData.id;
    }

    // 4. Test Get Courses
    const getRes = await fetch(`${API_URL}/courses`);
    const getData = await getRes.json();
    assert(getRes.ok && Array.isArray(getData) && getData.some((c: any) => c.id === testCourseId), 'Retrieve courses list (includes new course)');

    // 5. Test Delete Course
    if (testCourseId) {
      const deleteRes = await fetch(`${API_URL}/courses/${testCourseId}`, {
        method: 'DELETE',
        headers: { 'Cookie': sessionCookie },
      });
      assert(deleteRes.ok, 'Delete test course');
    }

    // 6. Test Settings Fetch
    console.log('\nTesting Settings API...');
    const settingsRes = await fetch(`${API_URL}/settings`);
    assert(settingsRes.ok, 'Fetch global site settings');

  } catch (err: any) {
    console.error('\nTests aborted due to unexpected error:', err.message);
  }

  console.log(`\n--- Test Results ---`);
  console.log(`Total: ${passed + failed}`);
  console.log(`Passed: ${passed}`);
  console.log(`Failed: ${failed}`);
  
  if (failed > 0) {
    process.exit(1);
  } else {
    process.exit(0);
  }
}

runTests();
