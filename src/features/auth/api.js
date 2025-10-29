// Fetch-based login that maps API response to { user, token }
export const loginApi = async (credentials) => {
    const formBody = new URLSearchParams();
    formBody.append("username", credentials.username);
    formBody.append("password", credentials.password);
  
    const res = await fetch("https://app.moovymed.de/api/v1/user/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Accept: "application/json",
      },
      body: formBody.toString(),
    });
  
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || "Login failed");
    }
  
    const data = await res.json();
  
    // Map response to shape expected by AuthSlice
    return {
      user: { username: credentials.username }, // if API has user details, replace with real data
      token: data.access_token || data.token || null,
    };
  };
  