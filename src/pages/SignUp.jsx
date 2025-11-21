import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const SignUp = () => {
   const BASE_URL = "http://localhost:4000";

  const [formData, setFormData] = useState({
    name: "Anurag singh",
    email: "anurag@gmail.com",
    password: "Abcd@12345",
  });

  // serverError will hold the error message from the server
  const [serverError, setServerError] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Clear the server error as soon as the user starts typing in either field
    if (serverError) {
      setServerError("");
    }

    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${BASE_URL}/user/login`, {
        method: "POST",
        body: JSON.stringify(formData),
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
      });

      const data = await response.json();
      if (data.error) {
        // If there's an error, set the serverError message
        setServerError(data.error);
      } else {
        // On success, navigate to home or any other protected route
        navigate("/");
      }
    } catch (error) {
      console.error("Error:", error);
      setServerError("Something went wrong. Please try again.");
    }
  };

  // If there's an error, we'll add "input-error" class to both fields
  const hasError = Boolean(serverError);
  return (
    <div className="flex min-h-screen max-h-screen">
      <section className="hidden w-1/2 items-center justify-center bg-brand p-10 lg:flex xl:w-2/5">
        <div className="flex max-h-[800px] max-w-[430px] flex-col justify-center space-y-12">
          <img
            src="/assets/icons/logo-full.svg"
            alt="logo"
            width={224}
            height={82}
            className="h-auto"
          />

          <div className="space-y-5 text-white">
            <h1 className="text-4xl">Manage your files the best way</h1>
            <p className="body-1">
              This is a place where you can store all your documents.
            </p>
          </div>
          <img
            src="/assets/images/files.png"
            alt="Files"
            width={340}
            height={340}
            className="transition-all hover:rotate-2 hover:scale-105"
          />
        </div>
      </section>

      <section className="flex flex-1 flex-col items-center bg-white p-4 py-10 lg:justify-center lg:p-10 lg:py-0">
        <div className="mb-16 lg:hidden">
          <img
            src="/assets/icons/logo-full-brand.svg"
            alt="logo"
            width={224}
            height={82}
            className="h-auto w-[200px] lg:w-[250px]"
          />
        </div>

       

    <div className="md:min-h-screen w-full flex flex-col items-center justify-baseline md:justify-center px-4">


  <form className="w-full max-w-xl" onSubmit={handleSubmit}>
      <h1 className="text-left text-4xl mr-auto text-gray-600 font-extrabold">Register</h1>
    
    {/* Full name */}
    <div className="form-group my-6 flex flex-col justify-center rounded-xl py-2 border px-3 shadow border-[#f2f5f9]">
      <label htmlFor="textname" className="font-thin leading-8 text-[18px]">
        FullName
      </label>
      <input
        className={`input text-[14px]  border-none outline-0 text-gray-900 placeholder:text-gray-400 ${hasError ? "input-error" : ""}`}
        type="text"
        id="name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Enter your email"
        required
      />
    </div>
    {/* Email */}
    <div className="form-group my-6 flex flex-col justify-center rounded-xl py-2 border px-3 shadow border-[#f2f5f9]">
      <label htmlFor="email" className="font-extralight leading-8 text-[18px]">
        Email
      </label>
      <input
        className={`input text-[14px] border-none outline-0 text-gray-900 placeholder:text-gray-400 ${hasError ? "input-error" : ""}`}
        type="email"
        id="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Enter your email"
        required
      />
    </div>

    {/* Password */}
    <div className="form-group my-6 flex flex-col justify-center rounded-xl py-2 border px-3 shadow border-[#f2f5f9]">
      <label htmlFor="password" className="font-extralight leading-8 text-[18px]">
        Password
      </label>
      <input
        className={`input text-[14px] border-none outline-0 text-gray-900 placeholder:text-gray-400 ${hasError ? "input-error" : ""}`}
        type="password"
        id="password"
        name="password"
        value={formData.password}
        onChange={handleChange}
        placeholder="Enter your password"
        required
      />
    </div>

    {/* Confirm Password */}
    <div className="form-group my-6 flex flex-col justify-center rounded-xl py-2 border px-3 shadow border-[#f2f5f9]">
      <label htmlFor="password" className="font-extralight leading-8 text-[18px]">
        Confirm password
      </label>
      <input
        className={`input text-[14px] border-none outline-0 text-gray-900 placeholder:text-gray-400 ${hasError ? "input-error" : ""}`}
        type="password"
        id="password"
        name="password"
        value={formData.password}
        onChange={handleChange}
        placeholder="Enter your password"
        required
      />
    </div>
      {serverError && <p className=" mb-3 mt-0 text-red-700">{serverError}</p>}

    <button type="submit" className="submit-button cursor-pointer bg-brand w-full text-xl py-5 rounded-full text-white">
      Register
    </button>
  </form>

  <p className="link-text text-center mt-4">
    Already have an account? <Link to="/signin" className="text-brand">Sign-in</Link>
  </p>
</div>

         
     
      </section>
    </div>
  
  );
};

export default SignUp;
