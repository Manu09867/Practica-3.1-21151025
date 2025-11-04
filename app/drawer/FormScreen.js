import {
    Checkbox,
    CheckboxGroup,
    CheckboxIcon,
    CheckboxIndicator,
    CheckboxLabel,
} from '@/components/ui/checkbox';
import {
    FormControl,
    FormControlHelper,
    FormControlHelperText,
    FormControlLabel,
    FormControlLabelText
} from '@/components/ui/form-control';
import { HStack } from '@/components/ui/hstack';
import { CheckIcon, ChevronDownIcon, CircleIcon, Icon } from '@/components/ui/icon';
import { Link, LinkText } from '@/components/ui/link';
import { Pressable } from '@/components/ui/pressable';
import {
    Radio,
    RadioGroup,
    RadioIcon,
    RadioIndicator,
    RadioLabel,
} from '@/components/ui/radio';
import {
    Select,
    SelectIcon as SelectArrowIcon,
    SelectBackdrop,
    SelectContent,
    SelectDragIndicator,
    SelectDragIndicatorWrapper,
    SelectInput,
    SelectItem,
    SelectPortal,
    SelectTrigger,
} from '@/components/ui/select';
import {
    Slider,
    SliderFilledTrack,
    SliderThumb,
    SliderTrack,
} from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Textarea, TextareaInput } from '@/components/ui/textarea';
import { VStack } from '@/components/ui/vstack';
import { ArrowUpRight } from 'lucide-react-native';
import React, { useState } from 'react';
import { Text as RNText, ScrollView, StyleSheet, View } from 'react-native';


export default () => {
    const [selectedValues, setSelectedValues] = useState([]);
    const [isPressed, setIsPressed] = useState(false);
    const [sliderValue, setSliderValue] = useState(10);
    const [radioValue, setRadioValue] = useState('Mario');
    const [textareaValue, setTextareaValue] = useState('');
    const [isSwitchOn, setIsSwitchOn] = useState(true);
    const [selectValue, setSelectValue] = useState('');

    const toggleValue = (value) => {
        if (selectedValues.includes(value)) {
            setSelectedValues(selectedValues.filter((v) => v !== value));
        } else {
            setSelectedValues([...selectedValues, value]);
        }
    };

    const handlePress = () => setIsPressed(!isPressed);

    return (
        <ScrollView
            style={styles.container}
            keyboardShouldPersistTaps="always"
        >
            {/* Textarea */}
            <View style={styles.card}>
                <RNText style={styles.sectionTitle}>Escribe tu Objetivo</RNText>
                <FormControl>
                    <FormControlLabel>
                        <FormControlLabelText style={styles.boldText}>
                            ¿Qué villanos derrotarás hoy?
                        </FormControlLabelText>
                    </FormControlLabel>
                    <Textarea style={styles.textarea}>
                        <TextareaInput
                            placeholder="Hoy me dispondré a vencer a..."
                            value={textareaValue}
                            onChangeText={setTextareaValue}
                            style={styles.boldText}
                            placeholderTextColor="#555"
                        />
                    </Textarea>
                    <FormControlHelper>
                        <FormControlHelperText style={styles.boldText}>
                            ¡Comparte tu aventura con nosotros!
                        </FormControlHelperText>
                    </FormControlHelper>
                </FormControl>
            </View>

            {/* Checkboxes */}
            <View style={styles.card}>
                <RNText style={styles.sectionTitle}>Poderes</RNText>
                <CheckboxGroup value={selectedValues} onChange={setSelectedValues}>
                    <Checkbox value="mushroom" onChange={() => toggleValue('mushroom')} style={styles.checkbox}>
                        <CheckboxIndicator>
                            <CheckboxIcon as={CheckIcon} />
                        </CheckboxIndicator>
                        <CheckboxLabel style={styles.boldText}>Hongo</CheckboxLabel>
                    </Checkbox>
                    <Checkbox value="star" onChange={() => toggleValue('star')} style={styles.checkbox}>
                        <CheckboxIndicator>
                            <CheckboxIcon as={CheckIcon} />
                        </CheckboxIndicator>
                        <CheckboxLabel style={styles.boldText}>Estrella</CheckboxLabel>
                    </Checkbox>
                </CheckboxGroup>
            </View>

            {/* Switch */}
            <View style={styles.card}>
                <HStack space="md" alignItems="center">
                    <Switch
                        value={isSwitchOn}
                        onValueChange={setIsSwitchOn}
                        trackColor={{ false: '#ffb6b9', true: '#ff4757' }}
                        thumbColor="#fff"
                        activeThumbColor="#fff"
                        ios_backgroundColor="#ffb6b9"
                    />
                    <RNText style={[styles.switchText, styles.boldText]}>Dificultad fácil</RNText>
                </HStack>
            </View>

            {/* Radio Group */}
            <View style={styles.card}>
                <RNText style={styles.sectionTitle}>Escoge a tu personaje favorito</RNText>
                <FormControl>
                    <VStack space="sm">
                        <RadioGroup value={radioValue} onChange={setRadioValue}>
                            {['Mario', 'Luigi', 'Peach'].map((char) => (
                                <Radio key={char} size="md" value={char}>
                                    <RadioIndicator>
                                        <RadioIcon as={CircleIcon} /> {/* La bolita que se rellena */}
                                    </RadioIndicator>
                                    <RadioLabel>
                                        <RNText style={styles.boldText}>{char}</RNText>
                                    </RadioLabel>
                                </Radio>
                            ))}
                        </RadioGroup>
                    </VStack>
                    <RNText style={{ fontSize: 12, color: '#555', marginTop: 5 }}>
                        Escoge tu personaje favorito
                    </RNText>
                </FormControl>
            </View>



            {/* Slider */}
            <View style={styles.card}>
                <RNText style={styles.sectionTitle}>Nivel de poder de tu personaje</RNText>
                <Slider
                    defaultValue={sliderValue}
                    min={0}
                    max={100}
                    onChange={setSliderValue}
                    style={styles.slider}
                >
                    <SliderTrack style={styles.sliderTrack}>
                        <SliderFilledTrack style={styles.sliderFilledTrack} />
                    </SliderTrack>
                    <SliderThumb style={styles.sliderThumb} />
                </Slider>
                <RNText style={[styles.sliderText, styles.boldText]}>Nivel: {sliderValue}</RNText>
            </View>

            {/* Select */}
            <View style={[styles.cardNoShadow, styles.selectWrapper]}>
                <RNText style={styles.sectionTitle}>Selecciona tu misión</RNText>
                <Select value={selectValue} onValueChange={setSelectValue}>
                    <SelectTrigger
                        variant="outline"
                        size="md"
                        style={[styles.selectTrigger, { pointerEvents: 'auto' }]}
                    >
                        <SelectInput placeholder="Elige una opción" style={styles.boldText} />
                        <SelectArrowIcon as={ChevronDownIcon} style={{ marginRight: 10 }} />
                    </SelectTrigger>
                    <SelectPortal>
                        <SelectBackdrop />
                        <SelectContent>
                            <SelectDragIndicatorWrapper>
                                <SelectDragIndicator />
                            </SelectDragIndicatorWrapper>
                            <SelectItem label="Rescatar a Peach" value="peach" style={styles.boldText} />
                            <SelectItem label="Derrotar a Bowser" value="bowser" style={styles.boldText} />
                            <SelectItem label="Reunir estrellas" value="stars" style={styles.boldText} />
                            <SelectItem label="Explorar el castillo" value="castle" style={styles.boldText} />
                            <SelectItem label="Carrera con Luigi" value="luigi" style={styles.boldText} />
                        </SelectContent>
                    </SelectPortal>
                </Select>
            </View>


            {/* Link */}
            <HStack style={{ marginTop: 20, alignItems: 'center' }}>
                <RNText style={[{ fontSize: 18 }, styles.boldText]}>Ir a&nbsp;</RNText>
                <Link href="https://gluestack.io/" isExternal>
                    <HStack alignItems="center">
                        <LinkText size="lg" style={styles.boldText}>Nintendo</LinkText>
                        <Icon as={ArrowUpRight} size="lg" style={{ marginLeft: 5, color: '#ff6b81' }} />
                    </HStack>
                </Link>
            </HStack>

            {/* Pressable */}
            <Pressable
                onPress={handlePress}
                style={[styles.pressable, isPressed ? styles.pressed : styles.unpressed]}
            >
                <RNText style={styles.pressableText}>Comenzar juego</RNText>
            </Pressable>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#e0f7fa',
        padding: 15,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 15,
        padding: 15,
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },
    cardNoShadow: {
        backgroundColor: '#fff',
        borderRadius: 15,
        padding: 15,
        marginBottom: 15,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#ff3d00',
    },
    boldText: {
        color: '#000',
        fontWeight: 'bold',
    },
    checkbox: {
        marginBottom: 10,
    },
    textarea: {
        backgroundColor: '#fff0f5',
        borderRadius: 10,
        padding: 10,
    },
    switchText: {
        fontSize: 16,
        color: '#ff3d00',
    },
    sliderText: {
        marginTop: 5,
        fontWeight: 'bold',
        color: '#ff3d00',
    },
    selectTrigger: {
        backgroundColor: '#fff0f5',
        borderColor: '#ff6b81',
        borderWidth: 1,
        borderRadius: 10,
    },
    pressable: {
        borderRadius: 10,
        padding: 15,
        alignItems: 'center',
        marginTop: 20,
    },
    pressed: {
        backgroundColor: '#ff6b81',
    },
    unpressed: {
        backgroundColor: '#ff3d00',
    },
    pressableText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
    slider: {
        marginTop: 10,
        height: 40,
    },
    sliderTrack: {
        height: 10,
        borderRadius: 10,
        backgroundColor: '#ffe0e0',
    },
    sliderFilledTrack: {
        backgroundColor: '#ff3d00',
        borderRadius: 10,
    },
    sliderThumb: {
        backgroundColor: '#ff6b81',
        width: 25,
        height: 25,
        borderRadius: 12.5,
        borderWidth: 2,
        borderColor: '#fff',
    },
});
