// The FAQ section is wired to live data. JSONPlaceholder /posts maps cleanly
// onto a question/answer shape: title -> question, body -> answer.
const URL = 'https://jsonplaceholder.typicode.com/posts?_limit=6'

export async function getFaqs() {
  const res = await fetch(URL)
  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`)
  }
  const posts = await res.json()
  return posts.map((post) => ({
    id: post.id,
    question: post.title,
    answer: post.body,
  }))
}
