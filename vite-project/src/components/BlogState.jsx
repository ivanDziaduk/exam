import Header from "./Header";
import AddTheme from "./AddBlog";
import Blog from "./Blog";

function BlogState () {
    return (
        <>
            <Header></Header>
            <AddTheme />
        <Blog></Blog>
        <p></p>
        </>
    );
}

export default BlogState;