// hos defines a react component as a function
function HomePage({ name, image}) {
    return (
        <div>
        {/* JSX lets you write HTML-like code inside javascript */}
            <h1> Welcome, {name}</h1>
            {/* This is a normal paragraph */}
            <p> We're glad you visited the homepage</p>
            <img
                // This image is coming from the public/assests/images folder
                src={image}
                alt={name}
                width="200"
            />
        </div>
    );
}
export default HomePage;