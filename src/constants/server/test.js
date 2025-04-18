fetch('http://localhost:4000/planner')
  .then((data) => data.json())
  .then((data) => console.log(data));
