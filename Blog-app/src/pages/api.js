import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:4000",
    withCredentials: true,
});

// interceptores act like middleware , which modify the req like headers and setting the token

api.interceptors.request.use((req) => {
    // in the res the config is there we write it req but it actually config

    // const localStorageData = JSON.parse(localStorage.getItem("loginCredentials"))
    // const token = localStorageData.token

    // req.headers.Authorization = `Bearer ${token}`

    //tag access token to every api call
    const accessToken = localStorage.getItem("access-token");
    console.log(accessToken, "acces token in interceptor");

    if (accessToken) {
        req.headers.Authorization = `Bearer ${accessToken}`;
    }

    return req;
});

//yaha pe handle kr rha data kaise jayega har jagha
api.interceptors.response.use(
    (res) => {
        console.log(res, "this is interceptors response");
        return res.data;
    },
    async (err) => {
        const originalRequest = err.config;
        console.log(originalRequest, "Data from err of refresh-token");

        if (err.status == 401) {
            const refreshToken = localStorage.getItem("refresh-token");

            if (!refreshToken) {
                localStorage.clear();
            }

            try {
                // call an api to generete new token
                const res = await axios.post(
                    "http://localhost:4000/generateAccessToken",
                    {
                        refreshToken: refreshToken,
                    },
                );
                // update localstorage with new accesstoken
                localStorage.setItem("access-token", res.data.accessToken);

                // Retry/call original api
                return api(originalRequest);
            } catch (err) {
                localStorage.clear();
                return Promise.reject(err);
            }

            Promise.reject(err);
        }
    },
);

export default api;
