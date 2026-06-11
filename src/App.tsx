import { useState, useMemo, useCallback } from 'react';
import { Header } from './components/Header';
import { analyzeText } from './lib/analyzer';

const sampleText = "这是一段示例文本，用于演示字数统计功能。\n\nThis is a sample text to demonstrate the word counter. It supports both Chinese and English text analysis.\n\n字数统计器可以统计：\n- 中文字符数\n- 英文单词数\n- 总字数\n- 行数\n- 段落数\n- 阅读时间\n- 朗读时间\n\nReact, TypeScript, and Vite make a great combination for building modern web applications. The quick brown fox jumps over the lazy dog.\n\n2026年6月11日，产品工厂完成了第20个产品的开发。";

function App() {
  const [text, setText] = useState(sampleText);

  const stats = useMemo(() => analyzeText(text), [text]);

  const handleClear = useCallback(() => { setText(''); }, []);

  const statItems = [
    { label: '总字数', value: stats.words, color: 'from-primary-500 to-accent-500' },
    { label: '字符数', value: stats.characters, color: 'from-blue-500 to-cyan-500' },
    { label: '字符数(不含空格)', value: stats.charactersNoSpace, color: 'from-green-500 to-emerald-500' },
    { label: '中文字符', value: stats.chineseChars, color: 'from-yellow-500 to-orange-500' },
    { label: '英文单词', value: stats.englishWords, color: 'from-red-500 to-pink-500' },
    { label: '数字', value: stats.numbers, color: 'from-purple-500 to-violet-500' },
    { label: '行数', value: stats.lines, color: 'from-indigo-500 to-blue-500' },
    { label: '段落数', value: stats.paragraphs, color: 'from-teal-500 to-cyan-500' },
    { label: '句子数', value: stats.sentences, color: 'from-amber-500 to-yellow-500' },
    { label: '阅读时间(分钟)', value: stats.readingTime, color: 'from-rose-500 to-red-500' },
    { label: '朗读时间(分钟)', value: stats.speakingTime, color: 'from-fuchsia-500 to-pink-500' },
  ];

  return (
    <div className="min-h-screen bg-dark-50 dark:bg-dark-950">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary-400 via-accent-400 to-primary-400 bg-clip-text text-transparent mb-3">字数统计</h2>
          <p className="text-dark-500 dark:text-dark-400 max-w-xl mx-auto">实时统计字数、字符、行数、阅读时间</p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-6">
          {statItems.map(item => (
            <div key={item.label} className="glass-card p-4 animate-fade-in text-center">
              <p className="text-xs text-dark-400 dark:text-dark-500 mb-1">{item.label}</p>
              <p className={`text-3xl font-bold bg-gradient-to-r ${item.color} bg-clip-text text-transparent`}>
                {item.value.toLocaleString()}
              </p>
            </div>
          ))}
        </div>

        {/* Text editor */}
        <div className="glass-card p-4 sm:p-6 mb-8 animate-fade-in">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-medium text-dark-600 dark:text-dark-300">输入文本</h3>
            {text && <button onClick={handleClear} className="px-3 py-1.5 text-xs rounded-lg bg-dark-100 dark:bg-dark-800 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors">清空</button>}
          </div>
          <textarea value={text} onChange={(e) => setText(e.target.value)}
            placeholder="在此输入或粘贴文本..."
            className="w-full min-h-[300px] p-4 rounded-lg bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none resize-y font-mono text-sm leading-relaxed text-dark-800 dark:text-dark-200 placeholder-dark-400 transition-all"
            spellCheck={false} />
        </div>

        <footer className="text-center py-8 border-t border-dark-200 dark:border-dark-800">
          <p className="text-xs text-dark-400 dark:text-dark-500">
            WordCounter — 字数统计器 · 数据在浏览器本地处理 ·{' '}
            <a href="https://github.com/watermelontip/word-counter" target="_blank" rel="noopener noreferrer" className="text-primary-500 hover:text-primary-400 transition-colors">GitHub</a>
          </p>
        </footer>
      </main>
    </div>
  );
}
export default App;