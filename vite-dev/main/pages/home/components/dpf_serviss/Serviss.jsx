import React, { PureComponent as Component } from 'react';
import styles from './Serviss.module.less';
import Link from 'core/navigation/link';
import Image from 'ui/media/image';
import Svg from './svg/Svg';
import ProSvg from './svg/ProSvg';
import PhoneSvg from './svg/PhoneSvg';
import CheckboxSvg from './svg/CheckboxSvg';
import LocationSvg from './svg/LocationSvg';
import ArrowSvg from './svg/ArrowSvg';
import CleanSvg from './svg/CleanSvg';

import { motion } from 'framer-motion';

class Serviss extends Component {
	render() {
		return (
			<div className={styles.wrapper}>
				<div className={styles.imageBg} />
				<motion.div
					variants={getFadeInUp(0.2)}
					initial="initial"
					whileInView="animate"
					viewport={{ once: true, amount: 0.3 }}>
					<div className={styles.head}>
						<div className={styles.part}>
							<div className={styles.green}>
								<div className={styles.greenBg}>
									<Svg />
								</div>
								<div className={styles.textHead}>
									{_g.lang('page_description')}
								</div>
							</div>
							<ProSvg />
						</div>
						<div className={styles.btns}>
							<Link
								className={styles.btn}
								to={'tel:' + _g.lang('first_phone_number')}>
								<PhoneSvg />
								<div className={styles.textBtn}>
									{_g.lang('first_phone_number')}
								</div>
							</Link>
							<Link
								className={styles.btn}
								to={'tel:' + _g.lang('second_phone_number')}>
								<PhoneSvg />
								<div className={styles.textBtn}>
									{_g.lang('second_phone_number')}
								</div>
							</Link>
						</div>
					</div>
				</motion.div>
				<div className={styles.container}>
					<div className={styles.content}>
						<div className={styles.info}>
							<motion.div
								variants={getFadeInUp(0.4)}
								initial="initial"
								whileInView="animate"
								viewport={{ once: true, amount: 0.3 }}>
								<div className={styles.block1}>
									<div className={styles.subBlock1}>
										<div className={styles.heading}>
											{_g.lang('offer')}
											<span className={styles.orange}>
												{' '}
												{_g.lang('offer_desc')}
											</span>
										</div>
										<div className={styles.text}>{_g.lang('for_cars')}</div>
									</div>
									<div className={styles.points}>
										<div className={styles.point}>
											<CheckboxSvg />
											<div className={styles.text}>{_g.lang('cars')}</div>
										</div>
										<div className={styles.point}>
											<CheckboxSvg />
											<div className={styles.text}>{_g.lang('micro_bus')}</div>
										</div>
										<div className={styles.point}>
											<CheckboxSvg />
											<div className={styles.text}>{_g.lang('bus')}</div>
										</div>
										<div className={styles.point}>
											<CheckboxSvg />
											<div className={styles.text}>{_g.lang('fures')}</div>
										</div>
										<div className={styles.point}>
											<CheckboxSvg />
											<div className={styles.text}>{_g.lang('tractors')}</div>
										</div>
										<div className={styles.point}>
											<CheckboxSvg />
											<div className={styles.text}>
												{_g.lang('other_tehnics')}
											</div>
										</div>
									</div>
									<div className={styles.line} />
								</div>
							</motion.div>
							<motion.div
								variants={getFadeInUp(0.6)}
								initial="initial"
								whileInView="animate"
								viewport={{ once: true, amount: 0.3 }}
								style={{ width: '100%' }}>
								<div className={styles.block1}>
									<div className={styles.subBlock1}>
										<div className={styles.heading2}>
											{_g.lang('working_time')}
										</div>
										<div className={styles.time}>
											<div className={styles.time1}>
												<div className={styles.text}>
													{_g.lang('monday_friday')}
												</div>
												<div className={styles.timeText}>
													{_g.lang('working_hours')}
												</div>
											</div>
											<div className={styles.line2} />
											<div className={styles.time1}>
												<div className={styles.text}>
													{_g.lang('saturday_sunday')}
												</div>
												<div className={styles.timeText}>
													{_g.lang('call_before')}
												</div>
											</div>
										</div>
									</div>
									<div className={styles.line} />
								</div>
							</motion.div>
							<motion.div
								variants={getFadeInUp(0.8)}
								initial="initial"
								whileInView="animate"
								viewport={{ once: true, amount: 0.3 }}
								style={{ width: '100%' }}>
								<div className={styles.block1}>
									<div className={styles.subBlock1}>
										<div className={styles.heading2}>{_g.lang('location')}</div>
										<div className={styles.address}>
											<LocationSvg />
											<div className={styles.text}>{_g.lang('address')}</div>
										</div>
										<Link
											className={styles.btn2}
											to="https://www.google.com/maps?q=Jūrkalnes+iela+62,+Rīga,+Latvija"
											target="_blank"
											rel="noopener noreferrer">
											<div className={styles.textBtn}>
												{_g.lang('map_location')}
											</div>
											<ArrowSvg />
										</Link>
									</div>
									<div className={styles.line} />
								</div>
							</motion.div>
							<motion.div
								variants={getFadeInUp(0.9)}
								initial="initial"
								whileInView="animate"
								viewport={{ once: true, amount: 0.3 }}
								className={styles.width}>
								<div className={styles.block1}>
									<div className={styles.subBlock1}>
										<div className={styles.heading2}>{_g.lang('contacts')}</div>
										<div className={styles.btns}>
											<Link
												className={styles.btn}
												to={'tel:' + _g.lang('first_phone_number')}>
												<PhoneSvg />
												<div className={styles.textBtn}>
													{_g.lang('first_phone_number')}
												</div>
											</Link>
											<Link
												className={styles.btn}
												to={'tel:' + _g.lang('second_phone_number')}>
												<PhoneSvg />
												<div className={styles.textBtn}>
													{_g.lang('second_phone_number')}
												</div>
											</Link>
										</div>
									</div>
									<div className={styles.line} />
								</div>
							</motion.div>
						</div>

						<motion.div
							variants={getFadeInUp(0.3)}
							initial="initial"
							whileInView="animate"
							viewport={{ once: true, amount: 0.3 }}
							className={styles.width}>
							<div className={styles.mediaBtns}>
								<Link
									className={styles.btn}
									to={'tel:' + _g.lang('first_phone_number')}>
									<PhoneSvg />
									<div className={styles.textBtn}>
										{_g.lang('first_phone_number')}
									</div>
								</Link>
								<Link
									className={styles.btn}
									to={'tel:' + _g.lang('second_phone_number')}>
									<PhoneSvg />
									<div className={styles.textBtn}>
										{_g.lang('second_phone_number')}
									</div>
								</Link>
							</div>
						</motion.div>
						<div className={styles.image}>
							<motion.div
								variants={getFadeInUp(0.3)}
								initial="initial"
								whileInView="animate"
								viewport={{ once: true, amount: 0.3 }}>
								<Image
									src="/img/ui/media/otomatic.png"
									className={styles.mainImage}
								/>
							</motion.div>
							<motion.div
								variants={getFadeInLeft(0.3)}
								initial="initial"
								whileInView="animate"
								viewport={{ once: true, amount: 0.4 }}>
								<CleanSvg />
							</motion.div>
						</div>
					</div>
				</div>
			</div>
		);
	}
}

const getFadeInUp = (delay = 0) => ({
	initial: { opacity: 0, y: 35 },
	animate: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.6, ease: 'easeOut', delay },
	},
});

const getFadeInLeft = (delay = 0) => ({
	initial: { opacity: 0, x: -45 },
	animate: {
		opacity: 1,
		x: 0,
		transition: { duration: 0.6, ease: 'easeOut', delay },
	},
});

export default Serviss;
