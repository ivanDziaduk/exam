
import React, { useEffect, useState } from "react";
import './Blog.css';

function Blog() {

  const [data, setData] = useState([]);

    useEffect(() => { 
        const getData = async () => {
            try {
                const api = 'http://localhost:5000/bloglist'; 
                const response = await fetch(api);
        
                if (!response.ok) {
                  throw new Error('Ошибка получения');
                }
                const data = await response.json();
                setData(data);
            } catch (error) {
                console.error('Ошибка при загрузке данных:', error);
            }
        };
        getData();
    }, []);

return (
        <>

            
            <div className="news">
            <p style={{ fontsize: "30px" }}>Анонсы культурных событий,
Встречи с авторами</p>
            <ul >
                {data.map(item => (
                    <li key={item._id}>
                        
                        <strong>{item.title}
                            </strong>
                            <br></br>{item.description}
                    </li>
                ))}
            </ul>
            </div>

            
        </>
    );
};

export default Blog;