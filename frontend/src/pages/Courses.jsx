import { useEffect, useState } from "react";
import api from "../services/api";

function Courses() {

    const [courses, setCourses] = useState([]);

    useEffect(() => {

        const getCourses = async () => {
            try {
                const response = await api.get("/courses");

                setCourses(response.data);

            } catch (error) {
                console.error(error);
            }
        };

        getCourses();

    }, []);

    return (
        <div>
            <h1>Available Courses</h1>

            {courses.map((course) => (
                <div key={course.id}>
                    <h2>{course.title}</h2>
                    <p>{course.description}</p>
                    <p>{course.category}</p>
                </div>
            ))}
        </div>
    );
}

export default Courses;