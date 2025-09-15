import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';

import styles from './ArticleParamsForm.module.scss';
import { FormEvent, useRef, useState } from 'react';
import cn from 'classnames';
import { Select } from 'src/ui/select';
import {
	ArticleStateType,
	backgroundColors,
	contentWidthArr,
	defaultArticleState,
	fontColors,
	fontFamilyOptions,
	fontSizeOptions,
} from 'src/constants/articleProps';
import { RadioGroup } from 'src/ui/radio-group';
import { Separator } from 'src/ui/separator';
import { Text } from 'src/ui/text';
import { useOutsideClickClose } from 'src/ui/select/hooks/useOutsideClickClose';

interface props {
	setState: React.Dispatch<React.SetStateAction<ArticleStateType>>;
}

export const ArticleParamsForm = (props: props) => {
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const [font, setFont] = useState(fontFamilyOptions[0]);
	const [size, setSize] = useState(fontSizeOptions[0]);
	const [color, setColor] = useState(fontColors[0]);
	const [backColors, setBackColors] = useState(backgroundColors[0]);
	const [widthContent, setWidthContent] = useState(contentWidthArr[0]);

	function submit(e: FormEvent) {
		e.preventDefault();
		props.setState({
			fontFamilyOption: font,
			fontSizeOption: size,
			fontColor: color,
			backgroundColor: backColors,
			contentWidth: widthContent,
		});
		openForm();
	}

	function reset() {
		props.setState(defaultArticleState);
		openForm();
	}

	function openForm() {
		setIsMenuOpen(isMenuOpen ? false : true);
	}

	const asideRef = useRef<HTMLDivElement>(null);
	useOutsideClickClose({
		isOpen: isMenuOpen,
		rootRef: asideRef,
		onChange: setIsMenuOpen
	});

	return (
		<>
			<ArrowButton isOpen={isMenuOpen} onClick={openForm} />
			<aside
				className={cn(styles.container, isMenuOpen ? styles.container_open : '')}
				ref={asideRef}>
				<form className={styles.form} onSubmit={submit}>
					<Text size={31} uppercase family={'open-sans'} weight={800}>
						Задайте параметры
					</Text>
					<Select
						options={fontFamilyOptions}
						selected={font}
						title='Шрифт'
						onChange={(select) => {
							setFont(select);
						}}
					/>
					<RadioGroup
						options={fontSizeOptions}
						selected={size}
						title='Размер шрифта'
						name={''}
						onChange={(select) => {
							setSize(select);
						}}
					/>
					<Select
						options={fontColors}
						selected={color}
						title='Цвет шрифта'
						onChange={(select) => {
							setColor(select);
						}}
					/>
					<Separator />
					<Select
						options={backgroundColors}
						selected={backColors}
						title='Цвет фона'
						onChange={setBackColors}
					/>
					<Select
						options={contentWidthArr}
						selected={widthContent}
						title='Ширина контента'
						onChange={setWidthContent}
					/>
					<div className={styles.bottomContainer}>
						<Button
							title='Сбросить'
							htmlType='reset'
							type='clear'
							onClick={reset}
						/>
						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</aside>
		</>
	);
};
