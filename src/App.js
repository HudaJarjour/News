import './App.css';
import { useEffect,useState } from 'react';
import axios from 'axios';

function App() {
  const [articles,setArticles]=useState([]);
  useEffect(()=>{
    axios.get('https://gnews.io/api/v4/search?q=tesla&lang=en&max=5&token=94e482ab90f39a67b41580a6e2ccd574')
    .then(function(response){
      console.log(response.data.articles);
      setArticles(response.data.articles||[]);
     })
    .catch(function(error){
      console.log(error);
    })
},[]);
  return (
  <>
    <h1>Latest News Application</h1>
     <ul className='news-list'>
      {articles.map((article)=>{
        console.log(article);
        return(      
          <li key={article.url}>
            <div className='published-at'>{new Date(article.publishedAt).toDateString()}</div>
            <img src={article.image} alt={article.title}/>
            <a className='title' href={article.url} target='_blank'>{article.title}</a>
            <p className='description'>{article.description || "No Description"}</p>
            <div className='source'>
              <span>[source]</span>
              {article.source.name}
            </div>
          </li>
      )
    })
  }
    </ul>
  </>
  )
}

export default App;
