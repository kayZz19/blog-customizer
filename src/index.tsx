import { createRoot } from 'react-dom/client';
import { StrictMode, CSSProperties, useState } from 'react';
import clsx from 'clsx';

import { Article } from './components/article/Article';
import { ArticleParamsForm } from './components/article-params-form/ArticleParamsForm';
import { defaultArticleState } from './constants/articleProps';

import './styles/index.scss';
import styles from './styles/index.module.scss';

const domNode = document.getElementById('root') as HTMLDivElement;
const root = createRoot(domNode);

const App = () => {
	const [styleUpdate, setStyleUpdate] = useState(defaultArticleState)

	return (
		<main
			className={clsx(styles.main)}
			style={
				{
					'--font-family': styleUpdate.fontFamilyOption.value,
					'--font-size': styleUpdate.fontSizeOption.value,
					'--font-color': styleUpdate.fontColor.value,
					'--container-width': styleUpdate.contentWidth.value,
					'--bg-color': styleUpdate.backgroundColor.value,
				} as CSSProperties
			}>
			<ArticleParamsForm setState={setStyleUpdate}/>
			<Article />
		</main>
	);
};

root.render(
	<StrictMode>
		<App />
	</StrictMode>
);
