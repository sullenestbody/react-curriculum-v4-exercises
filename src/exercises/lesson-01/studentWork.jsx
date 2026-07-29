export default function StudentWork() {
  const name = 'Xavier';
  const age = 31;
  const hobbies = [
    'Playing and modding video games',
    'Learning web development',
    'Practicing martial arts',
    'Cooking',
  ];

  return (
    <div>
      <h1>About Me</h1>

      <p>
        My name is {name}. I am {age} years old, and I am learning React through
        Code the Dream.
      </p>

      <h2>My Hobbies and Interests</h2>

      <ul>
        {hobbies.map((hobby) => (
          <li key={hobby}>{hobby}</li>
        ))}
      </ul>
    </div>
  );
}
