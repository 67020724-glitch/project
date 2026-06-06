import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    Alert,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

// สร้างอินเตอร์เฟซระบุประเภทข้อมูลสำหรับรองรับการเพิ่มพิกัดจริง
interface Destination {
  id: string;
  title: string;
  date: string;
  distance: string;
  time: string;
}

export default function DestinationPage() {
  const router = useRouter();
  const [searchText, setSearchText] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    lat: 0,
    lng: 0,
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState<any[]>([]);

  // � โหลดประวัติสถานที่จาก localStorage เมื่อ app เปิด
  useEffect(() => {
    try {
      const savedDestinations = localStorage.getItem("destinations");
      if (savedDestinations) {
        setDestinations(JSON.parse(savedDestinations));
      }
    } catch (error) {
      console.log("ไม่สามารถโหลดประวัติได้");
    }
  }, []);

  // �📍 Mock data - สถานที่ยอดนิยม (เพิ่มตำแหน่ง coordinates + ที่อยู่ละเอียด)
  const placeSuggestions = [
    {
      id: "1",
      name: "บ้าน",
      description: "บ้านพักส่วนตัว",
      address: "เลขที่ 45 ซอยสุขสวัสดิ์ 34 แขวงสุขสวัสดิ์ เขตบางรัก กรุงเทพฯ",
      lat: 13.7563,
      lng: 100.5018,
    },
    {
      id: "2",
      name: "ที่ทำงาน",
      description: "สำนักงาน / โรงงาน",
      address: "เลขที่ 123 ถ.เพชรบุรี แขวงมักกะสัน เขตราชเทวี กรุงเทพฯ",
      lat: 13.728,
      lng: 100.5262,
    },
    {
      id: "3",
      name: "โรงเรียนสาธารณะ",
      description: "สถาบันการศึกษา",
      address: "เลขที่ 89 ต.บ้านฉาง อ.เมืองสมุทรปราการ สมุทรปราการ",
      lat: 13.85,
      lng: 100.48,
    },
    {
      id: "4",
      name: "มหาวิทยาลัยเทคโนโลยีพระจอมเกล้า",
      description: "สถาบันอุดมศึกษา",
      address: "เลขที่ 1 ซ.โปรแกรม ถ.บางโมแล แขวงบางโมแล เขตหลัง กรุงเทพฯ",
      lat: 13.7245,
      lng: 100.5317,
    },
    {
      id: "5",
      name: "มหาวิทยาลัยธรรมศาสตร์",
      description: "สถาบันอุดมศึกษา",
      address:
        "เลขที่ 2 พระจอมเกล้าเขต 2 ถ.พญาไท แขวงพญาไท เขตราชเทวี กรุงเทพฯ",
      lat: 13.7381,
      lng: 100.5316,
    },
    {
      id: "6",
      name: "มหาวิทยาลัยจุฬาลงกรณ์",
      description: "สถาบันอุดมศึกษา",
      address:
        "เลขที่ 254 ซ.เพชรบุรี 36 ถ.เพชรบุรี แขวงมักกะสัน เขตราชเทวี กรุงเทพฯ",
      lat: 13.7338,
      lng: 100.5323,
    },
    {
      id: "7",
      name: "ห้างสรรพสินค้าเอมควอเทียร์",
      description: "ศูนย์การค้า",
      address: "เลขที่ 555 ถ.เพชรบุรี แขวงมักกะสัน เขตราชเทวี กรุงเทพฯ",
      lat: 13.7454,
      lng: 100.5379,
    },
    {
      id: "8",
      name: "โรงพยาบาลสิรินธร",
      description: "สถานพยาบาล",
      address: "เลขที่ 2 ถ.จันทรเกษม แขวงวัฒนา เขตวัฒนา กรุงเทพฯ",
      lat: 13.7275,
      lng: 100.5248,
    },
    {
      id: "9",
      name: "สนามบินสุวรรณภูมิ",
      description: "ศูนย์ขนส่งอากาศ",
      address: "เลขที่ 333 ถ.อุดรธานี ต.หนองชะแง อ.บางพลี สมุทรปราการ",
      lat: 13.6921,
      lng: 100.7501,
    },
    {
      id: "10",
      name: "สนามบินดอนเมือง",
      description: "ศูนย์ขนส่งอากาศ",
      address: "เลขที่ 222 ถ.วิภาวดีรังสิต ต.สายไหม อ.จตุจักร กรุงเทพฯ",
      lat: 13.9113,
      lng: 100.607,
    },
    {
      id: "11",
      name: "ห้องสมุดแห่งชาติ",
      description: "แหล่งเก็บข้อมูล",
      address: "เลขที่ 6 ถ.สามเสน แขวงสามเสน เขตพญาไท กรุงเทพฯ",
      lat: 13.7481,
      lng: 100.5139,
    },
    {
      id: "12",
      name: "สถานีรถไฟกลาง",
      description: "ศูนย์ขนส่ง",
      address: "เลขที่ 100 ถ.ราชดำเนิน แขวงพระนคร เขตพระนคร กรุงเทพฯ",
      lat: 13.7363,
      lng: 100.5142,
    },
  ];

<<<<<<< HEAD
  // 🏠 จำลองข้อมูลรายการจุดหมายปลายทาง "บ้าน" 4 รายการตามดีไซน์ Figma
  const [destinations, setDestinations] = useState<any[]>([
    // { id: '1', title: 'บ้าน', date: '5 มี.ค. 2026', distance: '45.2 กม.', time: '10:30 น.' },
    // { id: '2', title: 'บ้าน', date: '4 มี.ค. 2026', distance: '45.2 กม.', time: '10:30 น.' },
    // { id: '3', title: 'บ้าน', date: '5 มี.ค. 2026', distance: '45.2 กม.', time: '10:30 น.' },
    // { id: '4', title: 'บ้าน', date: '4 มี.ค. 2026', distance: '45.2 กม.', time: '10:30 น.' },
  ]);
=======
  // 🎯 เคลียร์ค่าก้อนอาร์เรย์สมมติทิ้งทั้งหมด เพื่อให้หน้าจอเริ่มต้นว่างเปล่าคลีน ๆ ตามสั่งครับพี่!
  const [destinations, setDestinations] = useState<Destination[]>([]);

  // ฟังก์ชันจำลองสำหรับปุ่มกดเครื่องหมายบวก (+) เพื่อเพิ่มจุดหมายใหม่เข้าสเตทจริง
  const handleAddNewDestination = () => {
    const newPlace: Destination = {
      id: Date.now().toString(),
      title: 'จุดหมายใหม่ที่บันทึก',
      date: 'วันนี้',
      distance: '0.0 กม.',
      time: '--:-- น.'
    };
    setDestinations([newPlace, ...destinations]);
  };

  // Logic ระบบค้นหา: ทำงานกลั่นกรองแบบ Real-time เช่นเดิม
  const filteredDestinations = destinations.filter((item) =>
    item.title.toLowerCase().includes(searchText.toLowerCase())
  );
>>>>>>> origin/main

  // ➕ เปิด Modal เพื่อเพิ่มจุดหมายปลายทาง
  const handleOpenAddModal = () => {
    setFormData({ title: "", lat: 0, lng: 0 });
    setSearchQuery("");
    setSuggestions([]);
    setShowAddModal(true);
  };

  // 🔍 ค้นหาสถานที่ + เรียงลำดับตามระยะทาง
  const handleSearchPlace = (query: string) => {
    setSearchQuery(query);
    // สมมติว่าผู้ใช้อยู่ที่พิกัดนี้ (สี่แยกพญาไท)
    const userLat = 13.74;
    const userLng = 100.53;

    // ถ้ามี query ให้กรองสถานที่ ถ้าไม่มี ให้แสดงทั้งหมด
    const filtered =
      query.trim().length > 0
        ? placeSuggestions.filter(
            (place) =>
              place.name.toLowerCase().includes(query.toLowerCase()) ||
              place.description.toLowerCase().includes(query.toLowerCase()) ||
              place.address.toLowerCase().includes(query.toLowerCase()),
          )
        : placeSuggestions;

    // คำนวณระยะทาง (Haversine formula)
    const calculateDistance = (
      lat1: number,
      lon1: number,
      lat2: number,
      lon2: number,
    ) => {
      const R = 6371; // รัศมีโลก (กม.)
      const dLat = ((lat2 - lat1) * Math.PI) / 180;
      const dLon = ((lon2 - lon1) * Math.PI) / 180;
      const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos((lat1 * Math.PI) / 180) *
          Math.cos((lat2 * Math.PI) / 180) *
          Math.sin(dLon / 2) *
          Math.sin(dLon / 2);
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      return R * c;
    };

    // เพิ่มระยะทางและเรียงลำดับ
    const withDistance = filtered
      .map((place) => ({
        ...place,
        distance: calculateDistance(userLat, userLng, place.lat, place.lng),
      }))
      .sort((a, b) => a.distance - b.distance);

    setSuggestions(withDistance);
  };

  // ✅ เลือกสถานที่
  const handleSelectPlace = (place: any) => {
    setFormData({
      title: place.name,
      lat: place.lat,
      lng: place.lng,
    });
    setSearchQuery(place.name);
    setSuggestions([]);
  };

  // 💾 บันทึกจุดหมายปลายทาง
  const handleSaveDestination = () => {
    if (!formData.title.trim()) {
      Alert.alert("ข้อมูลไม่สมบูรณ์", "กรุณาเลือกจุดหมายปลายทาง");
      return;
    }

    // คำนวณระยะทาง
    const userLat = 13.74;
    const userLng = 100.53;
    const R = 6371;
    const dLat = ((formData.lat - userLat) * Math.PI) / 180;
    const dLon = ((formData.lng - userLng) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((userLat * Math.PI) / 180) *
        Math.cos((formData.lat * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;

    const newDestination = {
      id: String(destinations.length + 1),
      title: formData.title,
      date: new Date().toLocaleDateString("th-TH", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
      distance: distance.toFixed(1) + " กม.",
      time: "-",
    };
    const updatedDestinations = [newDestination, ...destinations];
    setDestinations(updatedDestinations);
    // 💾 บันทึกลง localStorage
    try {
      localStorage.setItem("destinations", JSON.stringify(updatedDestinations));
    } catch (error) {
      console.log("ไม่สามารถบันทึกประวัติได้");
    }
    setShowAddModal(false);
  };

  // ❌ ปิด Modal
  const handleCloseModal = () => {
    setShowAddModal(false);
  };

  return (
    <View style={styles.container}>
<<<<<<< HEAD
      {/* 👤 Header ส่วนบน: ปุ่มย้อนกลับ, หัวข้อ, และปุ่มบวก */}
      <View style={styles.headerRow}>
        <TouchableOpacity
          style={styles.circularHeaderButton}
          onPress={() => router.back()}
=======
      
      {/* 👤 Header ส่วนบน: จัดการปุ่มย้อนกลับให้คงที่ปลอดภัย */}
      <View style={styles.headerRow}>
        <TouchableOpacity 
          style={styles.circularHeaderButton} 
          onPress={() => router.replace('/(tabs)')} 
>>>>>>> origin/main
          activeOpacity={0.7}
        >
          <Ionicons name="chevron-back" size={22} color="#475569" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>เลือกจุดหมายปลายทาง</Text>
<<<<<<< HEAD

        <TouchableOpacity
          style={styles.circularHeaderButton}
          onPress={handleOpenAddModal}
          activeOpacity={0.7}
=======
        
        {/* ปุ่มบวกสำหรับเพิ่มพิกัดทางลัด */}
        <TouchableOpacity 
          style={styles.circularHeaderButton} 
          activeOpacity={0.7}
          onPress={handleAddNewDestination}
>>>>>>> origin/main
        >
          <Ionicons name="add" size={22} color="#475569" />
        </TouchableOpacity>
      </View>

      {/* 🔍 กล่องค้นหาจุดหมายปลายทาง (Search Bar) */}
      <View style={styles.searchContainerWrapper}>
        <View style={styles.searchInnerBox}>
          <Ionicons
            name="location"
            size={20}
            color="#E53E3E"
            style={styles.pinIcon}
          />
          <TextInput
            style={styles.searchInputField}
            placeholder="ไปที่ไหน?"
            placeholderTextColor="#94A3B8"
            value={searchText}
            onChangeText={setSearchText}
<<<<<<< HEAD
            onFocus={handleOpenAddModal}
=======
            returnKeyType="search"
            clearButtonMode="while-editing"
>>>>>>> origin/main
          />
          {searchText.length > 0 && (
            <TouchableOpacity onPress={() => setSearchText('')} style={{ marginRight: 8 }}>
              <Ionicons name="close-circle" size={16} color="#94A3B8" />
            </TouchableOpacity>
          )}
          <TouchableOpacity 
            style={styles.mapIconBtn} 
            activeOpacity={0.6}
            onPress={() => router.push('/map')}
          >
            <Ionicons name="map-outline" size={20} color="#475569" />
          </TouchableOpacity>
        </View>
      </View>

      {/* 📜 รายการจุดหมายปลายทาง (Scrollable List) */}
<<<<<<< HEAD
      {destinations.length === 0 ? (
        // 🎨 EMPTY STATE - ไม่มีจุดหมายปลายทาง
        <View style={styles.emptyStateContainer}>
          <View style={styles.emptyIconBox}>
            <Ionicons name="location" size={56} color="#34577C" />
          </View>
          <Text style={styles.emptyTitle}>ยังไม่มีจุดหมายปลายทาง</Text>
          <Text style={styles.emptySubtitle}>
            เพิ่มจุดหมายปลายทางแรกของคุณวันนี้
          </Text>
          <TouchableOpacity
            style={styles.emptyAddButton}
            onPress={handleOpenAddModal}
            activeOpacity={0.85}
          >
            <Ionicons name="add-circle" size={20} color="#FFF" />
            <Text style={styles.emptyAddButtonText}>เพิ่มจุดหมายปลายทาง</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <ScrollView
          style={styles.scrollArea}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {destinations.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.destinationItemCard}
              activeOpacity={0.9}
              onPress={() => router.push("/map")} // 🗺️ กดแล้วจะลิ้งก์ไปหน้าแผนที่ถัดไป (โฟลเดอร์ map ของพี่)
            >
              <View style={styles.cardInternalRow}>
                {/* ซีกซ้าย: ไอคอนรูปบ้านสีน้ำเงินเข้ม */}
                <View style={styles.homeIconBlueBox}>
                  <Ionicons name="home" size={24} color="#FFF" />
                </View>
=======
      <ScrollView style={styles.scrollArea} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {destinations.length === 0 ? (
          // 🌟 กรณีที่ 1: หน้าจอคลีนบริสุทธิ์ ยังไม่มีข้อมูลใด ๆ ในเครื่องเลย
          <View style={styles.emptyContainer}>
            <View style={styles.emptyIconCircle}>
              <Ionicons name="map-outline" size={36} color="#94A3B8" />
            </View>
            <Text style={styles.emptyMainText}>ยังไม่มีประวัติจุดหมายปลายทาง</Text>
            <Text style={styles.emptySubText}>คุณสามารถค้นหาตำแหน่งด้านบน หรือกดปุ่มเครื่องหมายบวกเพื่อบันทึกสถานที่โปรดได้ครับ</Text>
            
            <TouchableOpacity 
              style={styles.addFirstPlaceBtn}
              activeOpacity={0.8}
              onPress={handleAddNewDestination}
            >
              <Ionicons name="add-circle-outline" size={18} color="#FFF" />
              <Text style={styles.addFirstPlaceText}>เพิ่มจุดหมายแรก</Text>
            </TouchableOpacity>
          </View>
        ) : filteredDestinations.length > 0 ? (
          // กรณีที่ 2: มีข้อมูลประวัติการบันทึกอยู่ และแสดงผลการกรองค้นหาตามจริง
          filteredDestinations.map((item) => (
            <TouchableOpacity 
              key={item.id} 
              style={styles.destinationItemCard} 
              activeOpacity={0.7}
              onPress={() => router.push('/map')} 
            >
              <View style={styles.cardInternalRow}>
                
                <View style={styles.homeIconBlueBox}>
                  <Ionicons 
                    name={item.title.includes('บ้าน') ? "home" : "location-sharp"} 
                    size={22} 
                    color="#FFF" 
                  />
                </View>

                <View style={styles.destinationDetailContent}>
                  <View style={styles.titleAndArrowRow}>
                    <Text style={styles.destinationTitleText}>{item.title}</Text>
                    <Ionicons name="chevron-forward" size={18} color="#94A3B8" />
                  </View>
                  
                  <View style={styles.metaDataInfoRow}>
                    <View style={styles.metaDataColumn}>
                      <Text style={styles.metaLabelText}>วันที่</Text>
                      <Text style={styles.metaValueText}>{item.date}</Text>
                    </View>
                    
                    <View style={styles.metaDataColumn}>
                      <Text style={styles.metaLabelText}>ระยะทาง</Text>
                      <Text style={styles.metaValueText}>{item.distance}</Text>
                    </View>
                    
                    <View style={styles.metaDataColumn}>
                      <Text style={styles.metaLabelText}>เวลา</Text>
                      <Text style={styles.metaValueText}>{item.time}</Text>
                    </View>
                  </View>

                </View>
              </View>
            </TouchableOpacity>
          ))
        ) : (
          // กรณีที่ 3: ผู้ใช้พิมพ์ค้นหาชื่อสถานที่อยู่ แต่ระบบค้นหาในอาร์เรย์แล้วไม่พบคำตรงกัน
          <View style={styles.emptyContainer}>
            <Ionicons name="search-outline" size={44} color="#94A3B8" style={{ marginBottom: 10 }} />
            <Text style={styles.emptyMainText}>ไม่พบจุดหมายปลายทางที่ค้นหา</Text>
            <Text style={styles.emptySubText}>ลองตรวจสอบตัวอักษรหรือพิมพ์ใหม่อีกครั้งครับพี่</Text>
          </View>
        )}
      </ScrollView>
>>>>>>> origin/main

                {/* ซีกขวา: ข้อมูลรายละเอียดทั้งหมด */}
                <View style={styles.destinationDetailContent}>
                  <View style={styles.titleAndArrowRow}>
                    <Text style={styles.destinationTitleText}>
                      {item.title}
                    </Text>
                    <Ionicons
                      name="chevron-forward"
                      size={18}
                      color="#94A3B8"
                    />
                  </View>

                  {/* แถวข้อมูลสถิติย่อยด้านล่าง */}
                  <View style={styles.metaDataInfoRow}>
                    <View style={styles.metaDataColumn}>
                      <Text style={styles.metaLabelText}>วันที่</Text>
                      <Text style={styles.metaValueText}>{item.date}</Text>
                    </View>

                    <View style={styles.metaDataColumn}>
                      <Text style={styles.metaLabelText}>ระยะทาง</Text>
                      <Text style={styles.metaValueText}>{item.distance}</Text>
                    </View>

                    <View style={styles.metaDataColumn}>
                      <Text style={styles.metaLabelText}>เวลา</Text>
                      <Text style={styles.metaValueText}>{item.time}</Text>
                    </View>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}

      {/* 🎯 MODAL - ฟอร์มเพิ่มจุดหมายปลายทาง */}
      <Modal
        visible={showAddModal}
        transparent
        animationType="slide"
        onRequestClose={handleCloseModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {/* Header Modal */}
            <View style={styles.modalHeader}>
              <TouchableOpacity onPress={handleCloseModal}>
                <Ionicons name="close" size={24} color="#1E293B" />
              </TouchableOpacity>
              <Text style={styles.modalTitle}>เพิ่มจุดหมายปลายทาง</Text>
              <View style={{ width: 24 }} />
            </View>

            {/* Form Fields */}
            <ScrollView
              style={styles.modalForm}
              showsVerticalScrollIndicator={false}
            >
              {/* ค้นหาจุดหมายปลายทาง */}
              <View style={styles.formGroup}>
                <Text style={styles.formLabel}>ค้นหาจุดหมายปลายทาง</Text>
                <View style={styles.searchInputContainer}>
                  <Ionicons
                    name="location-outline"
                    size={18}
                    color="#34577C"
                    style={styles.searchIcon}
                  />
                  <TextInput
                    style={styles.searchFormInput}
                    placeholder="พิมพ์ชื่อสถานที่..."
                    placeholderTextColor="#94A3B8"
                    value={searchQuery}
                    onChangeText={handleSearchPlace}
                    onFocus={() => handleSearchPlace(searchQuery)}
                  />
                </View>

                {/* Suggestions Dropdown */}
                {suggestions.length > 0 && (
                  <View style={styles.suggestionsContainer}>
                    {suggestions.map((place) => (
                      <TouchableOpacity
                        key={place.id}
                        style={styles.suggestionItem}
                        onPress={() => handleSelectPlace(place)}
                        activeOpacity={0.7}
                      >
                        <Ionicons name="location" size={16} color="#34577C" />
                        <View style={styles.suggestionTextContainer}>
                          <Text style={styles.suggestionName}>
                            {place.name}
                          </Text>
                          <Text style={styles.suggestionAddress}>
                            {place.address}
                          </Text>
                          <Text style={styles.suggestionDistance}>
                            ระยะทาง {place.distance.toFixed(1)} กม.
                          </Text>
                        </View>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}

                {/* Selected Place Display */}
                {formData.title && !suggestions.length && (
                  <View style={styles.selectedPlaceBox}>
                    <Ionicons
                      name="checkmark-circle"
                      size={20}
                      color="#16A34A"
                    />
                    <View style={{ flex: 1 }}>
                      <Text style={styles.selectedPlaceText}>
                        {formData.title}
                      </Text>
                      <Text
                        style={styles.selectedPlaceSubText}
                        numberOfLines={1}
                      >
                        {`Lat: ${formData.lat.toFixed(4)}, Lng: ${formData.lng.toFixed(4)}`}
                      </Text>
                    </View>
                  </View>
                )}
              </View>
            </ScrollView>

            {/* Action Buttons */}
            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={handleCloseModal}
                activeOpacity={0.7}
              >
                <Text style={styles.cancelButtonText}>ยกเลิก</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.saveButton}
                onPress={handleSaveDestination}
                activeOpacity={0.85}
              >
                <Text style={styles.saveButtonText}>บันทึก</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
<<<<<<< HEAD
    backgroundColor: "#F1F5F9", // พื้นหลังสีเทาอ่อน สบายตาอิงตาม Mockup
=======
    backgroundColor: '#F1F5F9', 
>>>>>>> origin/main
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 54,
    marginBottom: 16,
  },
  circularHeaderButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
<<<<<<< HEAD
    backgroundColor: "#FFF",
    justifyContent: "center",
    alignItems: "center",
    // ทำเงาขอบปุ่มกลมด้านบน
=======
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
>>>>>>> origin/main
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  headerTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1E293B",
  },
  searchContainerWrapper: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  searchInnerBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    borderRadius: 14,
    paddingHorizontal: 12,
    height: 46,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
  },
  pinIcon: {
    marginRight: 8,
  },
  searchInputField: {
    flex: 1,
    fontSize: 13,
    color: "#1E293B",
    fontWeight: "500",
    height: "100%",
  },
  mapIconBtn: {
    paddingLeft: 8,
    borderLeftWidth: 1,
    borderLeftColor: "#E2E8F0",
  },
  scrollArea: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  // 🎨 EMPTY STATE STYLES
  emptyStateContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    gap: 24,
  },
  emptyIconBox: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#E8F5E9",
    justifyContent: "center",
    alignItems: "center",
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1E293B",
    textAlign: "center",
  },
  emptySubtitle: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "center",
    lineHeight: 20,
  },
  emptyAddButton: {
    backgroundColor: "#34577C",
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 24,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 16,
  },
  emptyAddButtonText: {
    color: "#FFF",
    fontSize: 15,
    fontWeight: "700",
  },
  destinationItemCard: {
    backgroundColor: "#FFF",
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
<<<<<<< HEAD
    borderColor: "#E2E8F0",
    // ทำมิติเงาซ้อนหลังการ์ดแต่ละใบให้ลอยนูนสวยงาม
=======
    borderColor: '#E2E8F0',
>>>>>>> origin/main
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
  },
  cardInternalRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  homeIconBlueBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
<<<<<<< HEAD
    backgroundColor: "#34577C", // สีฟ้าน้ำเงินสไตล์ไอคอนบ้านในรูปดีไซน์
    justifyContent: "center",
    alignItems: "center",
=======
    backgroundColor: '#34577C', 
    justifyContent: 'center',
    alignItems: 'center',
>>>>>>> origin/main
    marginRight: 14,
  },
  destinationDetailContent: {
    flex: 1,
  },
  titleAndArrowRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  destinationTitleText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#34577C",
  },
  metaDataInfoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingRight: 10,
  },
  metaDataColumn: {
    flexDirection: "column",
  },
  metaLabelText: {
    fontSize: 10,
    color: "#94A3B8",
    fontWeight: "500",
    marginBottom: 2,
  },
  metaValueText: {
    fontSize: 11,
    color: "#475569",
    fontWeight: "600",
  },
<<<<<<< HEAD
  // 🎯 MODAL STYLES
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#F7FAFC",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: "90%",
    paddingTop: 20,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1E293B",
  },
  modalForm: {
    flex: 1,
    marginBottom: 20,
  },
  formGroup: {
    marginBottom: 20,
  },
  formLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#334155",
    marginBottom: 8,
  },
  formInput: {
    backgroundColor: "#FFF",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    color: "#1E293B",
    fontWeight: "500",
  },
  searchInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchFormInput: {
    flex: 1,
    fontSize: 14,
    color: "#1E293B",
    fontWeight: "500",
    paddingVertical: 6,
  },
  suggestionsContainer: {
    backgroundColor: "#FFF",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginTop: 8,
    maxHeight: 250,
  },
  suggestionItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
    gap: 10,
  },
  suggestionTextContainer: {
    flex: 1,
  },
  suggestionName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1E293B",
    marginBottom: 2,
  },
  suggestionAddress: {
    fontSize: 12,
    color: "#64748B",
    fontWeight: "400",
    marginTop: 2,
  },
  suggestionDistance: {
    fontSize: 11,
    color: "#34577C",
    fontWeight: "600",
    marginTop: 4,
  },
  selectedPlaceBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E8F5E9",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginTop: 8,
    gap: 10,
  },
  selectedPlaceText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#16A34A",
  },
  selectedPlaceSubText: {
    fontSize: 11,
    color: "#64748B",
    fontWeight: "400",
    marginTop: 2,
  },
  modalActions: {
    flexDirection: "row",
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: "#E2E8F0",
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  cancelButtonText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#475569",
  },
  saveButton: {
    flex: 1,
    backgroundColor: "#34577C",
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  saveButtonText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FFF",
  },
});
=======
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    paddingHorizontal: 20,
  },
  emptyIconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#F8FAFC',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  emptyMainText: {
    fontSize: 15,
    color: '#334155',
    fontWeight: '700',
    marginBottom: 6,
  },
  emptySubText: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '500',
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 20,
  },
  addFirstPlaceBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#004368',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    elevation: 2,
  },
  addFirstPlaceText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '700',
  },
});
>>>>>>> origin/main
