import React from 'react';
import './App.css';

function App() {
  const cats = [
    {
      id: 1,
      name: '행복한 고양이',
      emoji: '😸',
      description: '언제나 웃고 있는 밝은 성격의 고양이입니다. 햇볕 아래에서 낮잠 자는 것을 좋아해요.'
    },
    {
      id: 2,
      name: '장난꾸러기',
      emoji: '😺',
      description: '호기심이 많고 활발한 고양이입니다. 실뭉치와 깃털 장난감을 가지고 놀기를 좋아해요.'
    },
    {
      id: 3,
      name: '사랑스러운 냥이',
      emoji: '😻',
      description: '애교가 많고 사람을 좋아하는 고양이입니다. 주인의 무릎에서 잠드는 것이 일상이에요.'
    },
    {
      id: 4,
      name: '놀란 고양이',
      emoji: '🙀',
      description: '조금 겁이 많지만 순수한 마음을 가진 고양이입니다. 조용한 곳에서 쉬는 것을 선호해요.'
    },
    {
      id: 5,
      name: '도도한 고양이',
      emoji: '😼',
      description: '자존심이 강하고 독립적인 성격의 고양이입니다. 높은 곳에서 세상을 내려다보기를 좋아해요.'
    },
    {
      id: 6,
      name: '수줍은 고양이',
      emoji: '😽',
      description: '내성적이지만 따뜻한 마음을 가진 고양이입니다. 한번 마음을 열면 최고의 친구가 되어줘요.'
    }
  ];

  const funFacts = [
    '고양이는 하루에 12-16시간을 잠으로 보냅니다',
    '고양이의 수염은 몸의 균형을 잡는데 도움을 줍니다',
    '고양이는 32개의 근육으로 귀를 움직일 수 있습니다',
    '고양이의 심장은 분당 110-140번 뛰빗니다',
    '고양이는 색깔을 구별할 수 있지만 사람만큼 선명하지는 않습니다',
    '고양이의 발가락은 앞발에 5개, 뒷발에 4개씩 있습니다'
  ];

  return (
    <div className="App">
      <div className="container">
        <h1>🐱 귀여운 고양이들 🐱</h1>
        
        <div className="cat-grid">
          {cats.map(cat => (
            <div key={cat.id} className="cat-card">
              <div className="cat-emoji">{cat.emoji}</div>
              <div className="cat-name">{cat.name}</div>
              <div className="cat-description">{cat.description}</div>
            </div>
          ))}
        </div>
        
        <div className="fun-facts">
          <h2>🐾 고양이에 대한 재미있는 사실들</h2>
          <ul>
            {funFacts.map((fact, index) => (
              <li key={index}>{fact}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
