// list of my favorite films
const movies = [
    { title: "Inception", year: 2010, rating: 8.8, genre: "sci-fi" },
    { title: "The Dark Knight", year: 2008, rating: 9.0, genre: "action" },
    { title: "Interstellar", year: 2014, rating: 8.7, genre: "sci-fi" },
    { title: "Up", year: 2009, rating: 8.3, genre: "animation" },
    { title: "Tenet", year: 2020, rating: 7.3, genre: "sci-fi" },
    { title: "Coco", year: 2017, rating: 8.4, genre: "animation" }
];
// print each movie in the specified format using forEach
movies.forEach((movie) => {
    console.log(`${movie.title} (${movie.year}) - ${movie.rating}`);
});
// create and print a list consisting only of movie titles using map
const titles = movies.map((movie) => movie.title);
console.log(titles);
// find the films with a rating of 8.5 or higher and print their names
const topRatedTitles = movies
    .filter((movie) => movie.rating >= 8.5)
    .map((movie) => movie.title);
console.log(topRatedTitles);
// find a movie by title
const upMovie = movies.find((movie) => movie.title === "Up");
console.log(upMovie.year);
// search for a movie that doesn't exist
const randomMovie = movies.find((movie) => movie.title === "Once Upon a Time in Hollywood");
if (!randomMovie) {
    console.log("Movie not found");
}
// calculate and print the average rating of the films
const totalRating = movies.reduce((sum, movie) => sum + movie.rating, 0);
const averageRating = totalRating / movies.length;
console.log(`Average rating: ${averageRating.toFixed(2)}`);
// find the titles of sci-fi films released in 2010 and later in a single list
const scifiMovies = movies
    .filter((movie) => movie.year >= 2010 && movie.genre === "sci-fi")
    .map((movie) => movie.title);
console.log(scifiMovies);

// check whether the name specified with 'includes' exists in the second task array
console.log(titles.includes("Tenet"));