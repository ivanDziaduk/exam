import "./AddBlog.css";

function AddTheme() {
  const addforum = async (event) => {
    event.preventDefault();

    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;

    try {
      const response = await fetch("http://localhost:5000/addblog", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          description,
        }),
      });

      if (!response.ok) {
        throw new Error(await response.text());
      }

      const note = await response.json();
      console.log(note);
      alert("Успешно, перезагрузите страницу");
    } catch (error) {
      console.error(error);
      alert("Произошла ошибка");
    }
  };

  return (
    <>
      <div className="auth-container">
        <h1>Добавить мероприятие:</h1>
        <form onSubmit={addforum}>
          <label htmlFor="title">Название:</label>
          <input type="text" id="title" name="title" required />
          <br />
          <label htmlFor="description">Информация</label>
          <textarea
            id="description"
            name="description"
            rows="4"
            cols="10"
            required
          />
          <br />
          <button type="submit">Добавить</button>
        </form>
      </div>
    </>
  );
}

export default AddTheme;