import React, { useState } from 'react';

const questions = [
  {
    q: 'Q1. 새로운 세계의 문이 열렸습니다. 당신이 가장 먼저 하고 싶은 것은?',
    options: [
      { type: '우주 탐험형', text: '🚀 미지의 행성을 탐사한다' },
      { type: '마법 연구형', text: '🧙 금서가 가득한 도서관으로 간다' },
      { type: '디스토피아 생존형', text: '☢️ 붕괴된 도시에서 생존자를 찾는다' },
      { type: '용사 성장형', text: '⚔️ 검을 들고 모험을 떠난다' },
    ],
  },
  {
    q: 'Q2. 당신에게 가장 중요한 능력은?',
    options: [
      { type: '우주 탐험형', text: '기술과 지식' },
      { type: '마법 연구형', text: '마법과 직감' },
      { type: '디스토피아 생존형', text: '생존력과 판단력' },
      { type: '용사 성장형', text: '용기와 성장' },
    ],
  },
  {
    q: 'Q3. 당신이 원하는 결말은?',
    options: [
      { type: '우주 탐험형', text: '인류의 새로운 미래' },
      { type: '마법 연구형', text: '숨겨진 진실의 발견' },
      { type: '디스토피아 생존형', text: '끝까지 살아남는 것' },
      { type: '용사 성장형', text: '전설이 되는 것' },
    ],
  },
];

const results = {
  '우주 탐험형': {
    title: '🚀 우주 탐험형',
    desc: '당신은 미지의 세계를 개척하고 새로운 가능성을 찾는 탐험가입니다.',
    books: ['삼체', '듄', '프로젝트 헤일메리'],
  },
  '마법 연구형': {
    title: '🧙 마법 연구형',
    desc: '당신은 지식과 비밀을 탐구하는 연구자입니다.',
    books: ['어스시의 마법사', '해리포터', '바벨'],
  },
  '디스토피아 생존형': {
    title: '☢️ 디스토피아 생존형',
    desc: '당신은 혼란 속에서도 끝까지 살아남는 생존자입니다.',
    books: ['1984', '로드', '헝거게임'],
  },
  '용사 성장형': {
    title: '⚔️ 용사 성장형',
    desc: '당신은 시련을 극복하며 성장하는 용사입니다.',
    books: ['반지의 제왕', '위쳐', '왕좌의 게임'],
  },
};

export default function App() {
  const [answers, setAnswers] = useState([null, null, null]);
  const [result, setResult] = useState(null);

  const selectAnswer = (index, type) => {
    const updated = [...answers];
    updated[index] = type;
    setAnswers(updated);
  };

  const showResult = () => {
    const count = {};
    answers.forEach((a) => {
      count[a] = (count[a] || 0) + 1;
    });

    const top = Object.keys(count).reduce((a, b) =>
      count[a] >= count[b] ? a : b
    );

    setResult(results[top]);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0B1020',
      color: 'white',
      padding: '40px',
      fontFamily: 'sans-serif'
    }}>
      <div style={{maxWidth:'900px', margin:'0 auto'}}>
        <h1 style={{fontSize:'48px'}}>당신의 세계관은?</h1>

        {!result ? (
          <>
            {questions.map((question, qIndex) => (
              <div key={qIndex} style={{
                background:'#151C35',
                padding:'24px',
                borderRadius:'20px',
                marginBottom:'24px'
              }}>
                <h2>{question.q}</h2>

                {question.options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => selectAnswer(qIndex, option.type)}
                    style={{
                      display:'block',
                      width:'100%',
                      padding:'16px',
                      marginTop:'12px',
                      borderRadius:'12px',
                      border:'none',
                      cursor:'pointer',
                      background: answers[qIndex] === option.type ? '#7C3AED' : '#27304F',
                      color:'white',
                      fontSize:'16px'
                    }}
                  >
                    {option.text}
                  </button>
                ))}
              </div>
            ))}

            <button
              onClick={showResult}
              disabled={answers.includes(null)}
              style={{
                padding:'18px 32px',
                borderRadius:'999px',
                border:'none',
                background:'#8B5CF6',
                color:'white',
                fontSize:'20px',
                cursor:'pointer'
              }}
            >
              결과 확인하기
            </button>
          </>
        ) : (
          <div style={{
            background:'#151C35',
            padding:'32px',
            borderRadius:'24px'
          }}>
            <h2 style={{fontSize:'36px'}}>{result.title}</h2>
            <p>{result.desc}</p>

            <h3>📚 추천 도서</h3>

            <ul>
              {result.books.map((book) => (
                <li key={book} style={{marginBottom:'12px'}}>{book}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
